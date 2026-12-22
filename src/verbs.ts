/**
 * Mutation verbs, as database transactions.
 *
 * This file is the whole point of the rewrite. The old CLI's equivalent path
 * was: take an advisory PID lock file in the shared git dir → `git pull
 * --rebase` → edit frontmatter → `git commit` → synchronous `git push` → on a
 * non-fast-forward, `reset --hard` and retry once → on a second loss, give up.
 * That machinery is ~600 lines and it lost a claim outright on 2026-06-08.
 *
 * Here a claim is one conditional UPDATE whose affected-row count IS the race
 * resolution. No lock, no retry, no rollback, no reset.
 *
 * EXIT CODES are a contract with btwhooks and the agent skills — preserved
 * exactly from the old CLI:
 *   0  success, including an idempotent repeat
 *   2  benign conflict — "someone else holds it, pick another story"
 *   3  lost claim race
 *   1  real error
 *
 * SAVES, NOT `updateAll`, for anything that lands a story. `Relation#updateAll`
 * is one statement and skips callbacks, so a verb written that way is invisible
 * to the model callbacks in rfc-close.ts and the RFC never auto-closes. The one
 * deliberate exception is `claim` below, where the conditional update's
 * affected-row count IS the race resolution.
 */
import { Base } from "@blazetrails/activerecord";
import { Event, Rfc, Story, STORY_STATUSES, type StoryStatus } from "./models/index.js";
import { VerbExit } from "./db.js";

/** ISO seconds, matching the `claim:` format the old CLI wrote. */
export function nowIso(): string {
  return new Date().toISOString().replace(/\.\d+Z$/, "Z");
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

async function record(
  verb: string,
  storyId: string,
  extra: { pr?: string | null; actor?: string | null; detail?: unknown } = {},
): Promise<void> {
  await Event.create({
    at: nowIso(),
    verb,
    story_id: storyId,
    rfc_id: null,
    pr: extra.pr ?? null,
    actor: extra.actor ?? null,
    detail: extra.detail == null ? null : JSON.stringify(extra.detail),
  });
}

/**
 * The fields the OLD status owned that the NEW one invalidates.
 *
 * Leaving them behind produces a row that contradicts itself and stops agents
 * cold. A story moved off `blocked` kept its `blocked_by` text, which `export`
 * then wrote into the markdown frontmatter — so the first thing an agent read
 * on a `ready` story was a blocker saying the work could not be done. Six
 * spawns bounced off `sqlite-structure-tasks-in-memory-branch-has-no-rails-
 * counterpart` that way, two of them branching and committing nothing. Moving
 * to `ready` likewise drops a stale `claim`/`assignee`, which otherwise reads
 * as "someone else already owns this", and a `closed-reason` surviving onto a
 * `done` story claims shipped work was abandoned.
 *
 * Shared by every verb that moves status, because only `status` had it and the
 * others each left a different half-cleared row behind: `close` kept
 * `blocked_by`, `done` kept both. Six stories in the backlog carried one of
 * these contradictions, all of them flagged by validate and none of them
 * fixable by hand — the fields are DB-owned, which is exactly what the
 * owned-fields guard exists to enforce.
 *
 * `draft`/`ready` originally cleared `assignee`/`claim_at` but not `pr`, even
 * though validate's cross-field check requires all three null on those two
 * statuses — the same shape of gap this function exists to close, just missed
 * for a field only `markTracking` (in-progress/done) had ever written. Two
 * more backlog stories carried the resulting contradiction: `ready` with a
 * stale `pr` left over from a prior in-progress stamp, invisible to a
 * hand-edit for the same DB-owned reason as the six above.
 */
function clearedBy(status: StoryStatus): Record<string, unknown> {
  const fields: Record<string, unknown> = {};
  if (status !== "blocked") fields.blocked_by = null;
  if (status !== "closed") fields.closed_reason = null;
  // A reported stage is the claiming agent's report: it goes with the claim
  // (ready, draft), when the PR's facts take over (in-progress, done), and on
  // close. Only blocked and claimed keep the same agent on the story.
  if (status !== "blocked" && status !== "claimed") fields.stage = null;
  if (status === "ready" || status === "draft") {
    fields.assignee = null;
    fields.claim_at = null;
    fields.pr = null;
  }
  return fields;
}

async function findAll(ids: string[]): Promise<Story[]> {
  return Story.where({ id: ids }).toArray();
}

function requireFound(ids: string[], found: Story[]): void {
  const have = new Set(found.map((s) => s.id));
  const missing = ids.filter((id) => !have.has(id));
  if (missing.length) {
    console.error(`error: story not found: ${missing.join(", ")}`);
    throw new VerbExit(1);
  }
}

function requireStatus(value: string, what: string): void {
  if (!(STORY_STATUSES as readonly string[]).includes(value)) {
    console.error(
      `error: ${what} must be one of ${STORY_STATUSES.join(", ")} (got ${JSON.stringify(value)})`,
    );
    throw new VerbExit(1);
  }
}

/**
 * Claim, all-or-nothing across ids.
 *
 * The batch is atomic on purpose (ported rule): a bundle worker that claims 3
 * of 5 stories and then aborts leaves the other 2 `claimed` with nobody behind
 * them — invisible to `ready` (not ready) and to the merge sweep (no PR), i.e.
 * silently dropped from the backlog. One taken id refuses the lot.
 *
 * Re-claiming what we already hold is SUCCESS, not a conflict: the loop re-runs
 * `claim` after a client-side error, and the story is already ours.
 */
export async function claim(ids: string[], assignee: string): Promise<void> {
  await Base.transaction(async () => {
    const found = await findAll(ids);
    requireFound(ids, found);

    const taken = found.filter((s) => s.assignee !== null && s.assignee !== assignee);
    if (taken.length) {
      const verb = taken.length > 1 ? "are" : "is";
      console.error(`error: ${taken.map((s) => s.id).join(", ")} ${verb} already claimed`);
      throw new VerbExit(2);
    }

    // A `claimed` row nobody holds is available too: `ready` would never list
    // it again, and there is no holder to conflict with.
    const available = found.filter(
      (s) => (s.status === "ready" || s.status === "claimed") && s.assignee === null,
    );
    if (available.length === 0) {
      // Everything is already ours — idempotent repeat.
      for (const id of ids) console.log(`claimed ${id} as ${assignee}`);
      return;
    }

    const at = nowIso();
    for (const s of available) {
      // The race resolution. Zero rows means another agent claimed it between
      // our read and this write; nothing was written, so there is nothing to
      // roll back — we just report the loss.
      const affected = await Story.where({
        id: s.id,
        status: s.status,
        assignee: null,
      }).updateAll({
        status: "claimed",
        assignee,
        claim_at: at,
        updated_on: today(),
      });
      if (affected === 0) {
        console.error(`error: lost claim race on ${s.id} — pick another story`);
        throw new VerbExit(3);
      }
      await record("claim", s.id, { actor: assignee });
    }
    for (const id of ids) console.log(`claimed ${id} as ${assignee}`);
  });
}

/** Inverse of claim: claimed → ready, clearing the holder. */
export async function release(ids: string[], actor: string | null = null): Promise<void> {
  await Base.transaction(async () => {
    const found = await findAll(ids);
    requireFound(ids, found);
    for (const s of found) {
      if (s.status !== "claimed") {
        console.error(`error: ${s.id} is ${s.status}, not claimed — nothing to release`);
        throw new VerbExit(2);
      }
    }
    for (const s of found) {
      await Story.where({ id: s.id }).updateAll({
        status: "ready",
        ...clearedBy("ready"),
        updated_on: today(),
      });
      await record("release", s.id, { actor });
      console.log(`released ${s.id}`);
    }
  });
}

/**
 * `in-progress` and `done`, both stamped with the PR.
 *
 * Best-effort PER ID, unlike claim (ported rule): an id already carrying this
 * exact status+pr is skipped rather than aborting the rest, because a bundle
 * whose PR merged midway must be completable by re-running the same command.
 *
 * `in-progress` self-claims when unclaimed: the `/link` skill (and any other
 * caller that opens a PR without first running `claim`) marks a story
 * in-progress directly, and validate's cross-field check requires a claim
 * timestamp AND an assignee on `in-progress` — a row this call never stamped.
 * Three backlog stories carried that exact contradiction, invisible to a
 * hand-edit for the usual DB-owned reason. Backfilling only fires when
 * `claim_at` is still null, so it never overwrites a real claim, and it is
 * folded into the same best-effort skip check above it (not a separate
 * always-fires branch) so a bundle worker's repeat call for an
 * already-correctly-claimed sibling stays a true no-op.
 */
export async function markTracking(
  ids: string[],
  status: Extract<StoryStatus, "in-progress" | "done">,
  /** A normalized `repo#N` (see pr-ref.ts), or null for done-without-PR. */
  pr: string | null,
  /** Who made the mutation, for the `events` row: a sweep names itself. */
  actor: string | null = null,
): Promise<void> {
  await Base.transaction(async () => {
    const found = await findAll(ids);
    requireFound(ids, found);
    for (const s of found) {
      if (s.status === status && s.pr === pr && (status !== "in-progress" || s.claim_at !== null)) {
        console.log(`${status} ${s.id} (already, skipped)`);
        continue;
      }
      const selfClaim =
        status === "in-progress" && s.claim_at === null
          ? { claim_at: nowIso(), assignee: s.assignee ?? s.id }
          : {};
      await s.update({ status, pr, ...clearedBy(status), ...selfClaim, updated_on: today() });
      await record(status, s.id, { pr, actor });
      console.log(`${status} ${s.id}${pr === null ? "" : ` ${pr}`}`);
    }
  });
}

/**
 * Append a `spawn` event recording WHERE a dispatch came from.
 *
 * Spawn provenance was invisible: the loop, the story-page button, the RFC
 * batch button and the CI-fixer all called the same spawner, and nothing
 * recorded which. btwhooks' own Spawn registry is pruned once the PR opens, so
 * even that could not answer the question a week later.
 *
 * This lands in `events`, which is append-only and already what the velocity
 * and burndown charts read — so provenance is durable and chartable for free.
 *
 * Does NOT touch story state: a spawn is something that happened TO a story,
 * not a state transition. The claim that follows is the state change.
 */
export async function recordSpawn(
  ids: string[],
  source: string,
  opts: { branch?: string | null; pane?: string | null; rfc?: string | null } = {},
): Promise<void> {
  const detail = { source, branch: opts.branch ?? null, pane: opts.pane ?? null };

  // An RFC-scoped dispatch (a refine agent) names no story: it grooms a whole
  // RFC's backlog. Record it against rfc_id so the provenance is still there,
  // rather than dropping it for want of a story id.
  if (opts.rfc && ids.length === 0) {
    await Event.create({
      at: nowIso(),
      verb: "spawn",
      story_id: null,
      rfc_id: opts.rfc,
      pr: null,
      actor: source,
      detail: JSON.stringify(detail),
    });
    console.log(`recorded spawn (${source}) for rfc ${opts.rfc}`);
    return;
  }

  await Base.transaction(async () => {
    for (const id of ids) {
      await record("spawn", id, { actor: source, detail });
    }
  });
  console.log(`recorded spawn (${source}) for ${ids.length} stor${ids.length === 1 ? "y" : "ies"}`);
}

export async function block(id: string, reason: string): Promise<void> {
  await Base.transaction(async () => {
    const [s] = await findAll([id]);
    requireFound([id], s ? [s] : []);
    await Story.where({ id }).updateAll({
      status: "blocked",
      ...clearedBy("blocked"),
      blocked_by: reason,
      updated_on: today(),
    });
    await record("block", id, { detail: { note: reason } });
    console.log(`blocked ${id}`);
  });
}

/**
 * Close a story with a required reason.
 *
 * The reason is not decoration: a closed story is how work gets abandoned, and
 * this note is the only record of WHY. It is carried into `events` as well as
 * the row, so it survives even if the story file is later deleted.
 */
export async function close(id: string, reason: string): Promise<void> {
  if (!reason.trim()) {
    console.error("error: close requires a reason");
    throw new VerbExit(1);
  }
  await Base.transaction(async () => {
    const [s] = await findAll([id]);
    requireFound([id], s ? [s] : []);
    await s.update({
      status: "closed",
      ...clearedBy("closed"),
      closed_reason: reason,
      updated_on: today(),
    });
    await record("close", id, { detail: { note: reason } });
    console.log(`closed ${id}`);
  });
}

/**
 * Set the status of one or more stories directly, clearing whatever the old
 * status owned — see clearedBy above.
 *
 * All-or-nothing across ids, like claim: an unknown id, or a story outside
 * `from`, refuses the batch before anything is written.
 *
 * `from` is the guard a bulk move needs. Without it `status-set a b c ready`
 * would quietly pull an in-progress or done story back into the queue, and
 * clearedBy would drop its claim and PR on the way.
 */
export async function statusSet(
  ids: string[],
  status: StoryStatus,
  opts: { from?: StoryStatus | null } = {},
): Promise<void> {
  requireStatus(status, "status");
  // validate requires a holder on both (and a PR on in-progress), which only
  // their own verbs stamp.
  if (status === "claimed" || status === "in-progress") {
    const verb =
      status === "claimed" ? "claim <id> [--assignee NAME]" : "in-progress <id> --pr REPO#N";
    console.error(
      `error: status-set cannot set ${status}, which needs a holder — use \`tasks ${verb}\``,
    );
    throw new VerbExit(1);
  }
  const from = opts.from ?? null;
  if (from !== null) requireStatus(from, "--from");
  await Base.transaction(async () => {
    const found = await findAll(ids);
    requireFound(ids, found);
    if (from !== null) {
      const off = found.filter((s) => s.status !== from);
      if (off.length) {
        console.error(
          `error: not ${from}, nothing changed: ${off.map((s) => `${s.id} (${s.status})`).join(", ")}`,
        );
        throw new VerbExit(1);
      }
    }
    const byId = new Map(found.map((s) => [s.id, s]));
    for (const id of ids) {
      await byId.get(id)!.update({ status, ...clearedBy(status), updated_on: today() });
      await record("status", id, { detail: { arg: status } });
      console.log(`status ${status}: ${id}`);
    }
  });
}

export const REPORTED_STAGES = ["drafting", "self"] as const;
export type ReportedStage = (typeof REPORTED_STAGES)[number];

/**
 * Record the stage an agent reports for its story, the one transition the
 * dashboard cannot derive from the PR: Drafting to Self review (RFC 0232).
 * Every status change but `blocked` and `claimed` clears it (see clearedBy).
 * Any story status is accepted: the verb records what the agent reports.
 */
export async function setStage(id: string, stage: string): Promise<void> {
  if (!(REPORTED_STAGES as readonly string[]).includes(stage)) {
    console.error(`error: stage must be one of ${REPORTED_STAGES.join(", ")}`);
    throw new VerbExit(1);
  }
  await Base.transaction(async () => {
    const [s] = await findAll([id]);
    requireFound([id], s ? [s] : []);
    await Story.where({ id }).updateAll({ stage });
    await record("stage", id, { detail: { arg: stage } });
    console.log(`stage ${stage}: ${id}`);
  });
}

export async function setPriority(id: string, priority: number | null): Promise<void> {
  await Base.transaction(async () => {
    const [s] = await findAll([id]);
    requireFound([id], s ? [s] : []);
    await Story.where({ id }).updateAll({ priority, updated_on: today() });
    await record("priority", id, {
      detail: { arg: priority === null ? "(clear)" : String(priority) },
    });
    console.log(`priority ${priority === null ? "(clear)" : priority}: ${id}`);
  });
}

/**
 * An RFC's priority, which every story without its own inherits in the ready
 * queue. DB-owned like a story's: this writes the row, and export carries it
 * back out to the README. Editing the README's `priority:` does nothing once
 * the RFC exists.
 */
export async function setRfcPriority(id: string, priority: number | null): Promise<void> {
  if (priority !== null && (!Number.isInteger(priority) || priority < 0)) {
    console.error(`error: priority must be a non-negative integer or "clear"`);
    throw new VerbExit(1);
  }
  await Base.transaction(async () => {
    if (!(await Rfc.findBy({ id }))) {
      console.error(`error: no such RFC "${id}"`);
      throw new VerbExit(1);
    }
    await Rfc.where({ id }).updateAll({ priority });
    await Event.create({
      at: nowIso(),
      verb: "rfc-priority",
      story_id: null,
      rfc_id: id,
      pr: null,
      actor: null,
      detail: JSON.stringify({ arg: priority === null ? "(clear)" : String(priority) }),
    });
    console.log(`rfc-priority ${priority === null ? "(clear)" : priority}: ${id}`);
  });
}
