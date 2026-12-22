/**
 * Rehome: move a story to a different RFC.
 *
 * Like `new`, this is a MARKDOWN act, not a database one. A story's RFC is a
 * markdown-owned field (see ingest.ts's ownership split) and its identity on
 * disk is the path `rfcs/<rfc>/stories/<slug>.md`, so re-homing means moving
 * the file and rewriting its `rfc:` line — then letting ingest project the
 * change into the DB, exactly as it does for a story authored by hand in a PR.
 *
 * Writing `rfc_id` directly would leave `file_path` pointing at the old RFC's
 * directory, and the very next ingest of that path would read the file that is
 * still sitting there and put the story straight back.
 *
 * Ingest already models this move: a story file that vanishes from one RFC and
 * reappears under another is a rename, not an abandonment (`movedElsewhere`),
 * so the row keeps its history — every claim, PR and event — and is not closed
 * on the way through.
 *
 * The caller: an RFC being sunset re-homes the drafts that still have life in
 * them rather than closing work nobody decided to abandon.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { Rfc, Story, StoryPackage } from "./models/index.js";
import { currentBranch, mainWorktree } from "./db-path.js";
import { VerbExit } from "./db.js";
import { editFrontmatter } from "./frontmatter.js";
import { pushMain } from "./export.js";
import { ingest } from "./ingest.js";
import { rewriteCitations } from "./citations.js";
import { closeRfcIfComplete } from "./rfc-close.js";
import { refuseRetiredBucket } from "./retired-buckets.js";
import {
  applyRfcWidening,
  loadAll,
  planRfcWidening,
  rfcIsOver,
  stringList,
  validateStoryFile,
  type RfcWidening,
} from "./authoring.js";

export interface RehomeResult {
  moved: { id: string; from: string; to: string }[];
  committed: boolean;
}

/**
 * Move stories under a new RFC: git mv the files, rewrite `rfc:`, repoint the
 * prose that cites them by their old RFC (see citations.ts), commit, and ingest.
 *
 * All-or-nothing on validation (an unknown story or a terminal destination
 * refuses the whole batch), because a half-moved sunset leaves the operator
 * guessing which stories still need a home. The moves themselves are one
 * commit for the same reason.
 */
export async function rehome(
  ids: string[],
  toRfc: string,
  opts: { reason?: string | null; commit?: boolean } = {},
): Promise<RehomeResult> {
  // Author into the MAIN working tree, never the caller's worktree — a move
  // committed onto an agent's feature branch strands the story there. Same
  // rule, and the same reason, as `tasks new`.
  const tasksDir = mainWorktree();
  const branch = currentBranch(tasksDir);
  if (branch !== "main") {
    console.error(
      `error: ${tasksDir} is on ${branch ?? "a detached HEAD"}, not main — refusing to rehome.`,
    );
    throw new VerbExit(1);
  }

  const dest = await Rfc.findBy({ id: toRfc });
  if (!dest) {
    console.error(`error: no such RFC "${toRfc}"`);
    throw new VerbExit(1);
  }
  // A terminal RFC cannot take work: `pnpm validate` rejects a closed RFC that
  // holds an unfinished story, which is a red CI on main for everyone. Same
  // guard `tasks new` carries, for the same failure.
  if (rfcIsOver(dest.status)) {
    console.error(
      `error: RFC ${toRfc} is ${dest.status} — it cannot take stories.\n` +
        `  Reopen it, or pick an active RFC.`,
    );
    throw new VerbExit(1);
  }
  const tagged = await StoryPackage.where({ story_id: ids }).pluck("package");
  await refuseRetiredBucket(toRfc, tagged.map(String));

  const git = (args: string[]): string =>
    execFileSync("git", args, { cwd: tasksDir, encoding: "utf8" }).trim();

  const planned: { id: string; from: string; to: string }[] = [];
  const sources: string[] = [];
  for (const id of ids) {
    const s = await Story.findBy({ id });
    if (!s) {
      console.error(`error: story not found: ${id}`);
      throw new VerbExit(1);
    }
    if (s.rfc_id === toRfc) {
      console.log(`rehome ${id} (already under ${toRfc}, skipped)`);
      continue;
    }
    const from = s.file_path ?? join("rfcs", s.rfc_id, "stories", `${id}.md`);
    if (!existsSync(join(tasksDir, from))) {
      console.error(`error: ${id}: ${from} does not exist — nothing to move`);
      throw new VerbExit(1);
    }
    const to = join("rfcs", toRfc, "stories", `${id}.md`);
    if (existsSync(join(tasksDir, to))) {
      console.error(`error: ${to} already exists`);
      throw new VerbExit(1);
    }
    planned.push({ id, from, to });
    sources.push(s.rfc_id);
  }
  if (planned.length === 0) return { moved: [], committed: false };

  const widening = assertMovesValidate(tasksDir, planned, toRfc);
  // Read before the moves, which would make every moved file look edited.
  const dirty = new Set(git(["diff", "--name-only", "-z", "HEAD"]).split("\0").filter(Boolean));

  for (const m of planned) {
    mkdirSync(dirname(join(tasksDir, m.to)), { recursive: true });
    git(["mv", "--", m.from, m.to]);
    editFrontmatter(join(tasksDir, m.to), { rfc: `"${toRfc}"` });
    // Stage only these files — never `git add -A`, which would sweep up an
    // agent's in-flight edits sitting in the same worktree.
    git(["add", "--", m.to]);
    console.log(`rehomed ${m.id} -> ${toRfc}`);
  }
  const { rewritten, unsafe } = rewriteCitations(
    tasksDir,
    planned.map((m, i) => ({ id: m.id, from: sources[i], to: toRfc })),
    dirty,
  );
  for (let i = 0; i < rewritten.length; i += 200) {
    git(["add", "--", ...rewritten.slice(i, i + 200)]);
  }
  if (rewritten.length > 0) console.log(`repointed citations in ${rewritten.length} file(s)`);
  if (unsafe.length > 0) {
    console.error(
      `warning: these still cite a moved story by its old RFC; fix them by hand:\n` +
        unsafe.map((u) => `  ${u}`).join("\n"),
    );
  }
  const readme = applyRfcWidening(tasksDir, toRfc, widening);
  if (readme) git(["add", "--", readme]);

  let committed = false;
  if (opts.commit !== false) {
    const what = planned.length === 1 ? planned[0].id : `${planned.length} stories`;
    const reason = opts.reason?.trim();
    git(["commit", "-q", "-m", `rehome: ${what} -> ${toRfc}${reason ? `\n\n${reason}` : ""}`]);
    pushMain(tasksDir, "tasks rehome");
    committed = true;
    // Project the move into the DB the same way a merged PR would. Ingest
    // reads git, so it has to run AFTER the commit.
    await ingest();
    // Rehoming the last open story out of an RFC finishes it just as landing
    // one would, but the auto-close hangs off a story save that turns
    // TERMINAL, and a moved story usually isn't — so without this the source
    // RFC sits `active` with nothing left in it forever (0119 did, with all
    // 313 stories done or closed). Check each RFC we emptied.
    for (const from of new Set(sources)) await closeRfcIfComplete(from);
  }

  return { moved: planned, committed };
}

/**
 * `pnpm validate`'s story rules, run against each story as it will look under
 * `toRfc` — BEFORE anything moves, so a refusal leaves the tree untouched and
 * the batch stays all-or-nothing. The same guard `tasks new` runs
 * (assertValidateClean); a rehome that skipped it moved a story whose
 * `cluster:` its new RFC did not declare, and main went red.
 *
 * A moved story keeps its `cluster:` and `packages:`. A name some RFC already
 * declares is widened onto the destination README, as `tasks new` does; the
 * returned widening is applied once the moves are made.
 */
function assertMovesValidate(
  tasksDir: string,
  planned: { id: string; from: string; to: string }[],
  toRfc: string,
): RfcWidening {
  const sources = new Set(planned.map((m) => join(tasksDir, m.from)));
  const { rfcs, stories, unparsed } = loadAll(join(tasksDir, "rfcs"), {
    parseStory: (file: string) => sources.has(file),
  });
  const widening = planRfcWidening(rfcs, toRfc, {
    packages: stories.flatMap((s) => stringList(s.frontmatter?.packages)),
    clusters: stories.flatMap((s) =>
      typeof s.frontmatter?.cluster === "string" ? [s.frontmatter.cluster] : [],
    ),
  });
  const widened = rfcs.map((r) =>
    r.dir === toRfc && r.frontmatter
      ? {
          ...r,
          frontmatter: {
            ...r.frontmatter,
            packages: [...stringList(r.frontmatter.packages), ...widening.packages],
            clusters: [...stringList(r.frontmatter.clusters), ...widening.clusters],
          },
        }
      : r,
  );
  const arrived = stories.map((s) => ({
    ...s,
    rfc: toRfc,
    file: join(tasksDir, "rfcs", toRfc, "stories", `${s.id}.md`),
    frontmatter: s.frontmatter && { ...s.frontmatter, rfc: toRfc },
  }));

  const failures = arrived.flatMap((story) =>
    validateStoryFile({
      rfcs: widened,
      story,
      others: [...unparsed, ...arrived.filter((o) => o !== story)],
    }).errors.map((e) => `  rfcs/${toRfc}/stories/${story.id}.md: ${e}`),
  );
  if (failures.length > 0) {
    console.error(
      `error: after the move, these would fail \`pnpm validate\` — nothing rehomed.\n\n` +
        failures.join("\n"),
    );
    throw new VerbExit(1);
  }
  return widening;
}
