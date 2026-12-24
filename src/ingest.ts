/**
 * Ingest: git → DB, for markdown-owned fields only.
 *
 * The field ownership split is what keeps this from being bidirectional sync:
 *
 *   markdown owns  title, rfc, cluster, deps, deps-rfc, est-loc, packages,
 *                  body prose                  (written by agents via PR)
 *   DB owns        status, pr, claim, assignee, blocked-by, closed-reason,
 *                  updated, priority           (written by the mutation verbs)
 *
 * An RFC README is the other way round — its frontmatter is markdown-owned
 * (status included) EXCEPT `priority`, which `tasks rfc-priority` owns.
 *
 * The sets are DISJOINT, so ingest and export are two independent one-way
 * projections and cannot conflict. Every rule below exists to preserve that.
 *
 * Ingest is also the SOLE creator and deleter of story rows. A new story file
 * becomes a row; a deleted file (the documented way to abandon a story) removes
 * one. Both emit events.
 *
 * Frontmatter `status` is honored ON INSERT ONLY, as a birth seed
 * (`status: draft` / `ready`), and ignored forever after. "Seed value, not a
 * sync value" — otherwise a stale file would clobber a live claim.
 *
 * Incremental: a `last_ingested_sha` watermark in `meta` bounds the work to
 * `git diff <sha>..HEAD`, so this is cheap enough to run from the merge webhook.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Base } from "@blazetrails/activerecord";
import { VerbExit } from "./db.js";
import { normalizePrRef } from "./pr-ref.js";
import { parse as parseYaml } from "yaml";
import {
  Event,
  Meta,
  Rfc,
  Story,
  StoryDep,
  StoryPackage,
  StoryPath,
  StoryRfcDep,
} from "./models/index.js";
import { commitSha, currentBranch, headSha, mainWorktree } from "./db-path.js";
import { rebaseOntoOriginMain } from "./sync.js";
import { closeRfcIfComplete, withDeferredAutoClose } from "./rfc-close.js";
// @ts-expect-error — ported JS module, no type declarations
import { extractStoryPaths, RFC_DIR_RE } from "../scripts/lib.mjs";

export const MARKDOWN_OWNED = [
  "title",
  "rfc",
  "cluster",
  "deps",
  "deps-rfc",
  "est-loc",
  "packages",
] as const;

/**
 * Fields ingest must NEVER write and CI must never let a PR change. Kept here
 * next to the ingest rules so the guard and the reconciler cannot drift.
 */
export const DB_OWNED = [
  "status",
  "pr",
  "claim",
  "assignee",
  "blocked-by",
  "closed-reason",
  "stage",
  "updated",
  // `priority` moved here from MARKDOWN_OWNED. `tasks priority` has always
  // written it to the DB, but as a markdown-owned field export never carried
  // it back out and the next ingest of that story reverted it — so every
  // priority an agent set was silently temporary, and the ranking the queue
  // used disagreed with the file it came from. Four stories were drifting this
  // way when it was found. The verb exists and is used; make the ownership
  // match it. Frontmatter `priority:` is still honored as a birth seed on
  // insert, exactly like `status:`.
  "priority",
] as const;

export interface IngestResult {
  from: string | null;
  to: string;
  created: number;
  updated: number;
  closed: number;
  rfcsTouched: number;
  scanned: number;
}

interface Parsed {
  frontmatter: Record<string, unknown>;
  body: string;
}

function parseFile(path: string): Parsed | null {
  const text = readFileSync(path, "utf8");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return null;
  return { frontmatter: (parseYaml(m[1]) ?? {}) as Record<string, unknown>, body: m[2] };
}

function str(v: unknown): string | null {
  return v == null ? null : String(v);
}
function int(v: unknown): number | null {
  return Number.isInteger(v) ? (v as number) : null;
}
/** Only a well-formed `repo#N` seeds the column; validate rejects the rest. */
function prRef(v: unknown): string | null {
  return typeof v === "string" ? normalizePrRef(v) : null;
}

/**
 * Shares lib.mjs's RFC_DIR_RE rather than restating it: the exclusion list is
 * exactly the kind of rule that drifts when copied.
 */
function isRealRfcDir(dir: string): boolean {
  return (RFC_DIR_RE as RegExp).test(dir);
}

/**
 * Does `storyId` exist under some OTHER RFC directory than the one `rel` names?
 *
 * The tree is the authority here rather than the diff: a rename's add half may
 * sit in a later chunk, or in a later ingest run entirely if the two halves
 * land on different commits.
 */
function movedElsewhere(tasksDir: string, rel: string, storyId: string): boolean {
  const rfcsDir = join(tasksDir, "rfcs");
  if (!existsSync(rfcsDir)) return false;
  return readdirSync(rfcsDir).some(
    (dir) =>
      isRealRfcDir(dir) &&
      `rfcs/${dir}/stories/${storyId}.md` !== rel &&
      existsSync(join(rfcsDir, dir, "stories", `${storyId}.md`)),
  );
}

/** Story files live at rfcs/<rfc>/stories/<id>.md. */
const STORY_PATH = /^rfcs\/([^/]+)\/stories\/([^/]+)\.md$/;
const RFC_PATH = /^rfcs\/([^/]+)\/README\.md$/;

/**
 * Bring the main checkout in line with origin/main before reading it.
 *
 * Two things pull local and origin apart constantly: `tasks export` commits
 * state locally, and agents push story files straight to origin/main. Without
 * this, ingest reads a stale local HEAD and a story pushed by an agent is
 * invisible until someone happens to pull — which is exactly how a findings
 * story sat on origin with no row tonight.
 *
 * A rebase with autostash because local export commits are unpushed, so the two
 * sides genuinely diverge rather than fast-forward.
 */
function syncMain(tasksDir: string): void {
  try {
    rebaseOntoOriginMain(tasksDir);
  } catch (e) {
    // Non-fatal: ingest what we have rather than skipping the run entirely.
    console.error(`warning: could not sync main before ingest: ${(e as Error).message}`);
  }
}

/** Is `sha` still reachable from HEAD? A rebase or force-push orphans it. */
function isAncestor(tasksDir: string, sha: string): boolean {
  try {
    execFileSync("git", ["merge-base", "--is-ancestor", sha, "HEAD"], { cwd: tasksDir });
    return true;
  } catch {
    return false;
  }
}

function changedPaths(tasksDir: string, from: string | null, to: string): string[] {
  const args = from
    ? ["diff", "--name-only", `${from}..${to}`, "--", "rfcs/"]
    : ["ls-tree", "-r", "--name-only", to, "--", "rfcs/"];
  const out = execFileSync("git", args, {
    cwd: tasksDir,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  return out.split("\n").filter(Boolean);
}

async function replaceJoins(
  storyId: string,
  fm: Record<string, unknown>,
  body: string,
): Promise<void> {
  await StoryDep.where({ story_id: storyId }).deleteAll();
  await StoryRfcDep.where({ story_id: storyId }).deleteAll();
  await StoryPackage.where({ story_id: storyId }).deleteAll();
  await StoryPath.where({ story_id: storyId }).deleteAll();

  for (const d of (fm.deps as string[]) ?? []) {
    await StoryDep.create({ story_id: storyId, depends_on_id: d });
  }
  for (const d of (fm["deps-rfc"] as string[]) ?? []) {
    await StoryRfcDep.create({ story_id: storyId, rfc_id: d });
  }
  for (const p of (fm.packages as string[]) ?? []) {
    await StoryPackage.create({ story_id: storyId, package: p });
  }
  for (const p of extractStoryPaths(body) as string[]) {
    await StoryPath.create({ story_id: storyId, path: p });
  }
}

export async function ingest(opts: { tasksDir?: string; to?: string } = {}): Promise<IngestResult> {
  // ALWAYS the main working tree, never the caller's cwd. The database is
  // global (one per clone, via gitCommonDir) so it can only mirror one branch,
  // and that branch is main. Ingesting from a feature-branch worktree publishes
  // unmerged stories to every agent on the host — see mainWorktree().
  const tasksDir = opts.tasksDir ?? mainWorktree();
  // Refuse rather than mirror a branch. A detached or non-main main-worktree is
  // a transient state (a bisect, a rebase); ingesting it would write branch
  // content the next ingest cannot tell apart from merged content. Checked
  // BEFORE syncMain, which would otherwise pull origin/main into that branch.
  const branch = currentBranch(tasksDir);
  if (branch !== "main") {
    console.error(
      `error: ${tasksDir} is on ${branch ?? "a detached HEAD"}, not main — refusing to ingest.\n` +
        `  The database mirrors main. Ingesting another branch would publish unmerged\n` +
        `  stories to every agent sharing this checkout.`,
    );
    throw new VerbExit(1);
  }
  if (!opts.to) syncMain(tasksDir);
  const head = headSha(tasksDir);
  // Files are read from the working tree, so a commit it does not contain names
  // stories that are not on disk: they would be skipped, and the watermark
  // would still move past them.
  if (opts.to && !isAncestor(tasksDir, opts.to)) {
    console.error(
      `error: ${opts.to} is not in the history of ${tasksDir}, which is at ${head} — refusing to ingest.\n` +
        `  Update the checkout, or run \`tasks ingest\` without --to.`,
    );
    throw new VerbExit(1);
  }
  // A stored ref name would move with the checkout, so the watermark is a sha.
  const to = opts.to ? commitSha(tasksDir, opts.to) : head;

  // A stored watermark that is no longer an ancestor of HEAD was rewritten out
  // of history — by a rebase, an autostash pull, or a force-push. Diffing from
  // it silently yields the wrong set and SKIPS real changes: that is how two
  // recovered stories went missing tonight, with ingest cheerfully reporting
  // "0 created". Treat an unreachable watermark as no watermark and re-scan.
  let from = await Meta.get("last_ingested_sha");
  if (from && !isAncestor(tasksDir, from)) {
    console.error(
      `warning: watermark ${from.slice(0, 9)} is no longer in history (rebase or force-push) — full re-scan`,
    );
    from = null;
  }

  const result: IngestResult = {
    from,
    to,
    created: 0,
    updated: 0,
    closed: 0,
    rfcsTouched: 0,
    scanned: 0,
  };

  await backfillBodies(tasksDir);
  if (from === to) return result;

  const paths = changedPaths(tasksDir, from, to);
  result.scanned = paths.length;

  // Chunked transactions, NOT one big one.
  //
  // A full re-scan touches 7,000+ stories. Wrapped in a single transaction it
  // holds SQLite's write lock for minutes, and busy_timeout is 10s — so every
  // other writer fails outright. That is not theoretical: a re-scan running in
  // the background made a live post-merge hook fail with "database is locked"
  // and very likely broke the worker's own `tasks done` at the same time.
  //
  // Chunking keeps each lock hold to well under the busy_timeout, so concurrent
  // claims and closes just wait their turn. The cost is that a crashed re-scan
  // leaves partial progress — which is fine, because the watermark is only
  // advanced at the end, so the next run redoes it.
  const CHUNK = 200;
  // Postpone the RFC close check until every path in the push is read; see
  // withDeferredAutoClose for the 0241 incident this prevents.
  await withDeferredAutoClose(async () => {
    for (let i = 0; i < paths.length; i += CHUNK) {
      await ingestChunk(paths.slice(i, i + CHUNK), tasksDir, result);
    }
    await sweepVanishedRfcs(tasksDir, result);
  });
  await Meta.set("last_ingested_sha", to);

  return result;
}

/**
 * Fill `body` on rows that predate the column. Ingest only reads what a diff
 * names, so without this an unchanged document would never be searchable. A
 * file that cannot be read or parsed gets "", so it is not tried every run.
 */
async function backfillBodies(tasksDir: string): Promise<void> {
  const CHUNK = 200;
  for (const model of [Story, Rfc] as const) {
    const rows = (
      (await model.where({ body: null }).pluck("id", "file_path")) as [string, string | null][]
    ).filter((row): row is [string, string] => row[1] !== null);
    for (let i = 0; i < rows.length; i += CHUNK) {
      await Base.transaction(async () => {
        for (const [id, rel] of rows.slice(i, i + CHUNK)) {
          const abs = join(tasksDir, rel);
          const body = existsSync(abs) ? (parseFile(abs)?.body ?? "") : "";
          await model.where({ id }).updateAll({ body });
        }
      });
    }
  }
}

async function ingestChunk(paths: string[], tasksDir: string, result: IngestResult): Promise<void> {
  await Base.transaction(async () => {
    for (const rel of paths) {
      const rfcMatch = RFC_PATH.exec(rel);
      if (rfcMatch && isRealRfcDir(rfcMatch[1])) {
        await ingestRfc(tasksDir, rel, rfcMatch[1]);
        result.rfcsTouched++;
        continue;
      }
      const storyMatch = STORY_PATH.exec(rel);
      if (!storyMatch) continue;
      const [, rfcId, storyId] = storyMatch;
      // Apply build-index.mjs's own directory filter, which excludes
      // `0000-template/` — the literal copy-this starter, not a real RFC.
      // Without it ingest creates a phantom `template-story` row that no
      // markdown-derived index contains, and the two silently drift.
      if (!isRealRfcDir(rfcId)) continue;
      const abs = join(tasksDir, rel);

      if (!existsSync(abs)) {
        // A story that reappeared under a different RFC MOVED; it did not
        // vanish. git renders a rename as a delete plus an add, and the delete
        // sorts first whenever the destination RFC number is the higher one —
        // so without this the close below fires and the add that follows only
        // rewrites markdown-owned columns, leaving a live story silently
        // closed. Moving an RFC's open queue into a new RFC is the case that
        // hits it, one row per story.
        if (movedElsewhere(tasksDir, rel, storyId)) continue;

        // A vanished file CLOSES the story; it never deletes the row.
        //
        // The row carries the history — every claim, every PR, and the
        // closed_reason that is the only record of WHY work was abandoned.
        // Deleting it throws all of that away and leaves an `events` trail
        // pointing at a story that no longer exists. Closing keeps the record
        // and still takes it out of the ready queue, which is the only thing
        // deletion was achieving.
        //
        // Prefer `tasks close <id> <reason>`: it captures a real reason instead
        // of the generic one synthesized here.
        const existing = await Story.findBy({ id: storyId });
        if (existing && existing.status !== "closed") {
          // Saved, not `updateAll`: this is a landing like any other, and the
          // RFC auto-close hangs off the model callback (see rfc-close.ts).
          await existing.update({
            status: "closed",
            closed_reason:
              existing.closed_reason ??
              `Story file removed from the repo (${rel}). Closed by ingest; no reason was recorded — use \`tasks close\` to state one.`,
            updated_on: new Date().toISOString().slice(0, 10),
          });
          await Event.create({
            at: new Date().toISOString(),
            verb: "close",
            story_id: storyId,
            rfc_id: rfcId,
            detail: JSON.stringify({ note: "story file removed from the repo" }),
          });
          result.closed++;
        }
        continue;
      }

      const parsed = parseFile(abs);
      if (!parsed) continue;
      const { frontmatter: fm, body } = parsed;

      const markdownFields = {
        rfc_id: rfcId,
        title: str(fm.title),
        cluster: str(fm.cluster),
        est_loc: int(fm["est-loc"]),
        file_path: rel,
      };

      const existing = await Story.findBy({ id: storyId });
      if (existing) {
        // DB-owned columns are deliberately absent from this update. A PR that
        // hand-edits `status:` changes nothing here — which is why CI rejects
        // such a PR outright rather than letting it look like it worked.
        await Story.where({ id: storyId }).updateAll(markdownFields);
        result.updated++;
      } else {
        await Story.create({
          id: storyId,
          ...markdownFields,
          // Seed-on-insert only.
          priority: int(fm.priority),
          status: str(fm.status) ?? "draft",
          pr: prRef(fm.pr),
          assignee: str(fm.assignee),
          claim_at: str(fm.claim),
          blocked_by: str(fm["blocked-by"]),
          closed_reason: str(fm["closed-reason"]),
          updated_on: new Date().toISOString().slice(0, 10),
        });
        await Event.create({
          at: new Date().toISOString(),
          verb: "new",
          story_id: storyId,
          rfc_id: rfcId,
        });
        result.created++;
      }
      // Written apart from the row: the model ignores `body`, so no load carries it.
      await Story.where({ id: storyId }).updateAll({ body });
      await replaceJoins(storyId, fm, body);
    }
  });
}

/**
 * An RFC whose README is gone.
 *
 * Ingest reaps vanished STORY files but silently ignored vanished RFCs, and
 * every RFC leaves exactly one behind: `finalize-rfc.mjs` renames
 * `0000-<slug>` to `NNNN-<slug>` at merge, so the placeholder's README
 * disappears and the numbered one appears. Ingest created the new row and left
 * the old — two identical `active` RFCs 49 seconds apart, one of them pointing
 * at a directory that does not exist, both listed on the site.
 *
 * A placeholder is a RENAME, not an abandonment: hand its history to the
 * successor (same slug, different number) and drop the row, because the
 * identity itself was always temporary.
 *
 * Anything else is CLOSED, never deleted — the same rule stories follow, and
 * for the same reason: the row carries history that outlives the file, and a
 * numbered RFC whose directory vanished is a human decision worth preserving
 * rather than a lifecycle event.
 */
async function reapVanishedRfc(rfcId: string): Promise<void> {
  const rfc = await Rfc.findBy({ id: rfcId });
  if (!rfc) return;

  const placeholder = /^(?:0000|draft)-(.+)$/.exec(rfcId);
  if (placeholder) {
    const slug = placeholder[1];
    // The successor carries the same slug under its assigned number. Match on
    // the slug alone; the number is precisely what changed.
    const candidates = (await Rfc.all().toArray()).filter(
      (r) => r.id !== rfcId && r.id.endsWith(`-${slug}`) && /^\d{4}-/.test(r.id),
    );
    if (candidates.length === 1) {
      const to = candidates[0].id;
      // Repoint rather than delete: these are the birth events of stories that
      // now live under the numbered RFC, and they are the only record of when
      // that work was created.
      await Event.where({ rfc_id: rfcId }).updateAll({ rfc_id: to });
      await Story.where({ rfc_id: rfcId }).updateAll({ rfc_id: to });
      await StoryRfcDep.where({ rfc_id: rfcId }).updateAll({ rfc_id: to });
      await rfc.destroy();
      console.log(
        `ingest: ${rfcId} was finalized as ${to} — history repointed, placeholder row dropped`,
      );
      return;
    }
    // No single successor (finalized to a slug that also changed, or two
    // matches): fall through and close it, so nothing is lost.
  }

  if (rfc.status !== "closed") {
    await rfc.update({ status: "closed", updated_on: new Date().toISOString().slice(0, 10) });
    await Event.create({
      at: new Date().toISOString(),
      verb: "rfc-close",
      story_id: null,
      rfc_id: rfcId,
      pr: null,
      actor: "ingest",
      detail: JSON.stringify({ note: "RFC directory removed from the repo" }),
    });
    console.log(`ingest: ${rfcId}'s README is gone — closed (row kept for its history)`);
  }
}

async function ingestRfc(tasksDir: string, rel: string, rfcId: string): Promise<void> {
  const abs = join(tasksDir, rel);
  if (!existsSync(abs)) {
    await reapVanishedRfc(rfcId);
    return;
  }
  const parsed = parseFile(abs);
  if (!parsed) return;
  const fm = parsed.frontmatter;

  const fields = {
    title: str(fm.title),
    owner: str(fm.owner),
    superseded_by: str(fm["superseded-by"]),
    packages: JSON.stringify(fm.packages ?? []),
    clusters: JSON.stringify(fm.clusters ?? []),
    related_rfcs: JSON.stringify(fm["related-rfcs"] ?? []),
    file_path: rel,
    // An RFC's dates are markdown-owned like the rest of its frontmatter, so
    // they belong in the UPDATE too. They used to be set on insert only, which
    // meant a README whose `updated:` moved never synced and the equivalence
    // gate reported a permanent one-row difference.
    created_on: str(fm.created)?.slice(0, 10) ?? null,
    updated_on: str(fm.updated)?.slice(0, 10) ?? null,
  };

  const existing = await Rfc.findBy({ id: rfcId });
  if (existing) {
    // An RFC's `status:` IS markdown-owned — unlike a story's. RFC status moves
    // through PR review (draft → active → closed), not through a CLI verb, so
    // the file is its source of truth and ingest must carry it across.
    await Rfc.where({ id: rfcId }).updateAll({ ...fields, status: str(fm.status) ?? "draft" });
    // Carrying the file's status across can put an auto-closed RFC back to
    // `active` — on a full re-scan the file has not been exported yet, so it
    // still says active while the DB has already closed it. Re-applying the
    // rule right here is what makes that self-healing: if the backlog really
    // is finished, it closes again; if a human reopened the RFC by adding
    // work, there is an open story and it stays active.
    await closeRfcIfComplete(rfcId);
  } else {
    await Rfc.create({
      id: rfcId,
      ...fields,
      status: str(fm.status) ?? "draft",
      // RFC priority is DB-owned (`tasks rfc-priority`), like a story's: the
      // README's `priority:` seeds the row on insert and is ignored after, so
      // an UPDATE above never reverts a priority set through the verb.
      priority: int(fm.priority),
    });
  }
  await Rfc.where({ id: rfcId }).updateAll({ body: parsed.body });
}

/**
 * Every RFC row whose file is gone, whether or not the diff mentioned it.
 *
 * The per-path reap above fires only when `rfcs/<id>/README.md` appears in
 * `changedPaths`, and for a finalized placeholder it never can. `git diff
 * --name-only` has rename detection ON by default, so the auto-finalize commit
 * that renames `rfcs/0000-<slug>/` to `rfcs/NNNN-<slug>/` reports the
 * DESTINATION path alone:
 *
 *     git diff --name-only 1f833aa2^..1f833aa2
 *       rfcs/0139-actiondispatch-journey-parity/README.md      <- only this
 *     git diff --no-renames --name-only 1f833aa2^..1f833aa2
 *       rfcs/0000-actiondispatch-journey-parity/README.md      <- and this
 *       rfcs/0139-actiondispatch-journey-parity/README.md
 *
 * So ingest sees the numbered half, creates its row, and is never once asked
 * about the placeholder — whose row it inserted 14 minutes earlier, during the
 * window between the RFC landing on main and the auto-finalize workflow
 * renaming it. That is how two `0000-` rows sat in the shared DB pointing at
 * directories that do not exist, listed as open RFCs.
 *
 * `--no-renames` would surface the delete half, but it changes the diff shape
 * for every story path too, and it cannot retract a row already inserted. The
 * tree is the cheaper authority — the same rule `movedElsewhere` already
 * follows — and it also cures rot that predates it. There are ~140 RFC rows,
 * so a full existence check costs nothing next to the chunk loop just run.
 *
 * Applies the identical policy to whatever it finds (placeholder → hand the
 * history to its numbered successor and drop the row; anything else → close,
 * never delete), so the sweep widens WHEN the rule runs, not what it decides.
 */
async function sweepVanishedRfcs(tasksDir: string, result: IngestResult): Promise<void> {
  const rfcsDir = join(tasksDir, "rfcs");
  // A bare or missing rfcs/ is a broken checkout, not 140 abandoned RFCs.
  if (!existsSync(rfcsDir) || !readdirSync(rfcsDir).some(isRealRfcDir)) return;

  // Scan outside any transaction, then reap one RFC per transaction — for the
  // reason the chunk loop above is chunked: a single transaction spanning the
  // whole table holds SQLite's write lock past the 10s busy_timeout and makes
  // concurrent claims and closes fail outright. Per-RFC keeps each hold to the
  // handful of writes reapVanishedRfc actually makes.
  const vanished = (await Rfc.all().toArray()).filter(
    (rfc) =>
      // A row with no recorded path predates file_path and cannot be checked;
      // absence of evidence is not a vanished file.
      rfc.file_path &&
      // A CLOSED row whose file is gone is the documented steady state, not
      // drift (equivalence.ts says so where it skips exactly this row). Without
      // this, every such RFC is re-reaped on every ingest forever — a no-op
      // transaction each time, and an rfcsTouched count that never settles.
      rfc.status !== "closed" &&
      !existsSync(join(tasksDir, rfc.file_path)),
  );

  for (const rfc of vanished) {
    await Base.transaction(async () => {
      await reapVanishedRfc(rfc.id);
    });
    // Counted so `tasks ingest` reports the repair it just made; without this
    // an ingest that retracted two orphans prints the same line as one that
    // found none.
    result.rfcsTouched++;
  }
}

/** Test seam for the whole-tree RFC sweep (see ingest-reap.test.ts). */
export const sweepVanishedRfcsForTest = sweepVanishedRfcs;

/** Test seam for ingestRfc's vanished-README branch (see ingest-reap.test.ts). */
export const ingestRfcForTest = ingestRfc;
export const backfillBodiesForTest = backfillBodies;

/** Test seam for the vanished-vs-moved story branch (see ingest-reap.test.ts). */
export const ingestChunkForTest = ingestChunk;
