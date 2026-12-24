#!/usr/bin/env tsx
/**
 * The `tasks` CLI.
 *
 * Read verbs serve the ported pure ranking functions over an index built from
 * the DB. Mutation verbs are transactions (src/verbs.ts). There is no lock
 * file, no pull/rebase/push, and no rollback — see src/verbs.ts for why.
 *
 * Every mutation republishes index.json/events.json, because btwhooks' Go side
 * reads those files rather than calling this CLI.
 */
import { readFileSync } from "node:fs";
import { Base } from "@blazetrails/activerecord";
import { connect, publishReadModels, VerbExit } from "./db.js";
import { buildIndex } from "./readmodel.js";
import { where } from "./where.js";
import { ingest } from "./ingest.js";
import { checkPendingMigrations } from "./migrator.js";
import { exportState } from "./export.js";
import {
  claimable,
  formatEmptyBundle,
  emptyBundleReason,
  listFiltered,
  nextBundle,
  storiesTouching,
  summarizeBundle,
  type Index,
  type StoryEntry,
} from "./ranking.js";
import {
  block,
  claim,
  close,
  markTracking,
  recordSpawn,
  release,
  setPriority,
  setStage,
  setRfcPriority,
  statusSet,
} from "./verbs.js";
import { NEW_USAGE, newStory } from "./authoring.js";
import { rehome } from "./rehome.js";
import { rfcStatusSet } from "./rfc-status.js";
import { setDeps } from "./set-deps.js";
import { staleBlockers } from "./stale-blockers.js";
import { normalizePrRef, PR_REF_USAGE } from "./pr-ref.js";
import { trailsCitationReport } from "./trails-citations.js";
import type { StoryStatus } from "./models/index.js";
import { Story } from "./models/index.js";

const USAGE = `tasks — RFC/story tracking

Read:
  ready [--rfc R] [--json]         unblocked stories, in ready-queue order
  next-bundle [--max-loc N] [--cluster C] [--rfc R] [--json]
  list [--status S] [--rfc R] [--json]
  show <id>
  touching <path>
  stale-blockers [--json]          blocked stories whose named PRs have all merged

Author:
  new <rfc> <slug> [--title T] [--status S] [--cluster C] [--est-loc N]
                   [--body-file F]
                   [--deps a,b] [--packages a,b] [--priority N] [--dry-run|--no-commit] [--allow-empty]
                   (new --help: commits, pushes and ingests into the shared DB)

Mutate:
  claim <id...> [--assignee NAME]
  release <id...> [--actor NAME]
  in-progress <id...> --pr REPO#N   (e.g. --pr trails#7228, --pr tasks#94)
  done <id...> [--pr REPO#N] [--actor NAME]
  record-spawn <id...> --source S [--branch B] [--pane P]
  record-spawn --rfc R --source S [--pane P]      (RFC-scoped, e.g. a refine)
  block <id> <reason|--reason R>
  close <id> <reason|--reason R>
  status-set <id...> <status> [--from STATUS]   (the last positional is the status;
                                   --from refuses the batch unless every id is in STATUS)
                                   (claimed and in-progress are refused: use their own verbs)
                                   (done, close, and status-set to done or closed list, on stderr,
                                   where trails still names the story)
  priority <id> <n|clear>
  stage <id> <drafting|self>        the stage the agent reports (cleared by status changes but blocked/claimed)
  rfc-priority <rfc> <n|clear>
  rehome <id...> --to <rfc> [--reason R] [--no-commit]
                                   (repoints prose citing the ids by their old RFC)
  rfc-status <rfc> <draft|active|postponed|closed> [--reason R] [--no-commit]
  set-deps <id> <csv> | set-deps <id> [--add a,b] [--remove a,b]   [--no-commit]
  set-deps-rfc <id> (same forms as set-deps, for deps-rfc)
                                   (checks references + cycles; csv "" clears)

Sync:
  ingest [--to SHA]                git -> DB (markdown-owned fields); --to skips the pull of origin/main
                                   and refuses a commit the checkout does not have
  export [--no-commit]             DB -> git (DB-owned fields)
  reindex                          republish index.json / events.json
  where                            print resolved paths
`;

interface Flags {
  [k: string]: string | boolean;
}

const NEW_FLAGS = new Set([
  "title",
  "status",
  "cluster",
  "est-loc",
  "body-file",
  "deps",
  "packages",
  "priority",
  "no-commit",
  "dry-run",
  "allow-empty",
  "help",
]);

function parseArgs(argv: string[]): { cmd: string; pos: string[]; flags: Flags } {
  const [cmd = "", ...rest] = argv;
  const pos: string[] = [];
  const flags: Flags = {};
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = rest[i + 1];
      if (next !== undefined && !next.startsWith("--")) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      pos.push(a);
    }
  }
  return { cmd, pos, flags };
}

const str = (f: Flags, k: string): string | null =>
  typeof f[k] === "string" ? (f[k] as string) : null;
const num = (f: Flags, k: string): number | null => {
  const v = str(f, k);
  return v === null ? null : Number.isFinite(Number(v)) ? Number(v) : null;
};

function row(s: StoryEntry): string {
  const bits = [s.id];
  if (s.est_loc !== null) bits.push(`${s.est_loc} loc`);
  if (s.cluster) bits.push(s.cluster);
  if (s.priority !== null) bits.push(`p${s.priority}`);
  return `  ${bits.join("  ")}`;
}

/** How long `tasks new` waits on its follow-up ingest before giving up on it. */
const NEW_INGEST_TIMEOUT_MS = 45_000;

/**
 * Bound a promise. Used so a busy shared database turns into a clear message
 * about which half landed, rather than a silent multi-minute hang that reads as
 * a failure and invites a duplicating retry.
 */
function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    p,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`timed out after ${ms / 1000}s`)), ms).unref(),
    ),
  ]);
}

async function loadIndex(): Promise<Index> {
  return (await buildIndex()) as unknown as Index;
}

async function main(): Promise<number> {
  const { cmd, pos, flags } = parseArgs(process.argv.slice(2));
  if (!cmd || cmd === "help" || (flags.help && cmd !== "new")) {
    console.log(USAGE);
    return 0;
  }

  if (cmd === "where") {
    where();
    return 0;
  }

  await connect();
  await checkPendingMigrations();
  const json = flags.json === true;
  // Runs beside the mutation and its publish, so the search adds little time.
  let citations: Promise<string> | null = null;

  switch (cmd) {
    case "ready": {
      const rows = claimable(await loadIndex(), { rfc: str(flags, "rfc") ?? undefined });
      if (json) console.log(JSON.stringify(rows, null, 2));
      else {
        console.log(`${rows.length} ready`);
        for (const s of rows) console.log(row(s));
      }
      return 0;
    }

    case "next-bundle": {
      const maxLoc = num(flags, "max-loc") ?? 250;
      const opts = {
        maxLoc,
        cluster: str(flags, "cluster") ?? undefined,
        rfc: str(flags, "rfc") ?? undefined,
      };
      const index = await loadIndex();
      const rows = nextBundle(index, opts);
      if (json) {
        // The OBJECT shape is a contract with btwhooks, which unmarshals it
        // into bundleResult (spawnloop.go:706). Emitting a bare array made
        // every spawn attempt fail with "cannot unmarshal array into Go value
        // of type webhook.bundleResult" — the loop stayed enabled, tried, and
        // silently never spawned. Keep the old CLI's keys exactly.
        const summary = summarizeBundle(rows, maxLoc);
        console.log(
          JSON.stringify(
            {
              stories: rows,
              bundle_total_loc: summary.total,
              max_loc: maxLoc,
              lead_exceeds_budget: summary.leadExceedsBudget,
              empty_reason: rows.length === 0 ? emptyBundleReason(index, opts) : null,
            },
            null,
            2,
          ),
        );
        return 0;
      }
      if (rows.length === 0) {
        console.log(formatEmptyBundle(emptyBundleReason(index, opts), maxLoc));
        return 0;
      }
      const { total, leadExceedsBudget } = summarizeBundle(rows, maxLoc);
      console.log(
        `${rows.length} stories, ${total} loc${leadExceedsBudget ? " (over budget)" : ""}`,
      );
      for (const s of rows) console.log(row(s));
      return 0;
    }

    case "list": {
      const rows = listFiltered(await loadIndex(), {
        status: (str(flags, "status") as StoryStatus | null) ?? undefined,
        rfc: str(flags, "rfc") ?? undefined,
      });
      if (json) console.log(JSON.stringify(rows, null, 2));
      else for (const s of rows) console.log(row(s));
      return 0;
    }

    case "show": {
      if (!pos[0]) return usage();
      const index = await loadIndex();
      const s = index.stories.find((x) => x.id === pos[0]);
      if (!s) {
        console.error(`error: story "${pos[0]}" not found`);
        return 1;
      }
      const row = await Story.findBy({ id: s.id });
      console.log(JSON.stringify({ ...s, stage: row?.stage ?? null }, null, 2));
      return 0;
    }

    case "touching": {
      if (!pos[0]) return usage();
      const rows = storiesTouching(await loadIndex(), pos[0], { all: flags.all === true });
      if (json) console.log(JSON.stringify(rows, null, 2));
      else for (const s of rows) console.log(row(s));
      return 0;
    }

    case "stale-blockers": {
      const rows = await staleBlockers();
      if (rows === null) {
        console.error("notice: could not read PR states through `gh`; blockers not checked");
        return 0;
      }
      if (json) console.log(JSON.stringify(rows, null, 2));
      else {
        console.log(`${rows.length} blocked stories name only merged PRs; re-verify each blocker`);
        for (const r of rows) {
          const prs = r.prs.map((p) => `${p.ref} (merged ${p.mergedAt.slice(0, 10)})`);
          console.log(`  ${r.id}  ${prs.join(", ")}`);
        }
      }
      return 0;
    }

    // ── authoring ──
    case "new": {
      if (flags.help) {
        console.log(NEW_USAGE);
        return 0;
      }
      // An unknown flag or a stray positional (`--dryrun`, `-n`, `-h`) used to
      // be ignored, so a mistyped dry run committed, pushed and ingested.
      const unknown = Object.keys(flags).filter((k) => !NEW_FLAGS.has(k));
      if (pos.length !== 2 || unknown.length > 0) {
        if (unknown.length > 0) console.error(`error: unknown flag --${unknown.join(", --")}`);
        if (pos.length > 2) console.error(`error: unexpected argument ${pos.slice(2).join(" ")}`);
        console.error(NEW_USAGE);
        return 1;
      }
      const csv = (k: string): string[] | undefined => {
        const v = str(flags, k);
        return v
          ? v
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean)
          : undefined;
      };
      const bodyFile = str(flags, "body-file");
      const r = await newStory(pos[0], pos[1], {
        body: bodyFile ? readFileSync(bodyFile, "utf8") : undefined,
        title: str(flags, "title") ?? undefined,
        status: (str(flags, "status") as StoryStatus | null) ?? undefined,
        cluster: str(flags, "cluster"),
        estLoc: num(flags, "est-loc"),
        priority: num(flags, "priority"),
        deps: csv("deps"),
        packages: csv("packages"),
        commit: flags["no-commit"] === undefined && flags["dry-run"] === undefined,
        allowEmpty: flags["allow-empty"] === true,
      });
      console.log(
        r.committed
          ? `created ${r.path} (committed)`
          : `dry run: ${r.path} not written, nothing ingested`,
      );

      // The file and its commit are the DURABLE artifact; the index refresh is
      // derived and can be redone at any time. So a failing or slow ingest must
      // not report the whole command as failed — an agent that sees a non-zero
      // exit re-runs, and a re-run duplicates the story or collides on the slug.
      //
      // Bound it, and say plainly which half landed. Exit 0 either way: the
      // story exists, which is the opposite of what exit 1 communicates.
      //
      // Ask for the row itself. Ingest survives a failed sync and reads the
      // checkout as it was, so its counts can be all about other stories.
      if (r.committed) {
        let why = "main could not be synced, or does not have the commit yet";
        try {
          const ing = await withTimeout(ingest(), NEW_INGEST_TIMEOUT_MS);
          if (await Story.exists({ id: pos[1] })) {
            console.log(`  ingest: ${ing.created} created, ${ing.updated} updated`);
            break;
          }
        } catch (e) {
          why = (e as Error).message.includes("timed out")
            ? "the shared tasks database was busy"
            : (e as Error).message;
        }
        console.error(
          `\nwarning: story file created and committed, but it is NOT in the database (${why}).\n` +
            `  DO NOT re-run \`tasks new\` — it would duplicate the story or collide on the slug.\n` +
            `  Finish with:  tasks ingest`,
        );
      }
      break;
    }

    // ── mutations ──
    case "claim": {
      const ids = [...new Set(pos)];
      if (!ids.length) return usage();
      await claim(ids, str(flags, "assignee") ?? ids[0]);
      break;
    }
    case "release": {
      const ids = [...new Set(pos)];
      if (!ids.length) return usage();
      await release(ids, str(flags, "actor"));
      break;
    }
    case "in-progress":
    case "done": {
      const ids = [...new Set(pos)];
      if (!ids.length) return usage();
      // A given-but-unparseable --pr (a bare `123`, `--pr` with no value) is an
      // error, never "no PR": on `done` that silently drops the PR, and a bare
      // number is ambiguous across trails/tasks/trailmap — see pr-ref.ts.
      const raw = flags.pr;
      const pr = typeof raw === "string" ? normalizePrRef(raw) : null;
      if (raw !== undefined && pr === null) {
        console.error(`error: ${PR_REF_USAGE} (got ${JSON.stringify(raw)})`);
        return 1;
      }
      if (cmd === "in-progress" && pr === null) return usage();
      if (cmd === "done") citations = trailsCitationReport(ids);
      await markTracking(ids, cmd, pr, str(flags, "actor"));
      break;
    }
    case "record-spawn": {
      const ids = [...new Set(pos)];
      const source = str(flags, "source");
      const rfc = str(flags, "rfc");
      if (!source || (!ids.length && !rfc)) return usage();
      await recordSpawn(ids, source, {
        branch: str(flags, "branch"),
        pane: str(flags, "pane"),
        rfc,
      });
      break;
    }
    // `--reason` is preferred and positional is the fallback, matching the old
    // CLI exactly: btwhooks calls `close <id> --reason <text>` (spawnloop.go),
    // while agents type `close <id> <text>`. Accepting only the positional form
    // broke the dashboard's close button, which failed with a bare usage dump.
    case "block":
    case "close": {
      const id = pos[0];
      const reason = str(flags, "reason") ?? (pos.length > 1 ? pos.slice(1).join(" ") : null);
      if (!id || !reason) return usage();
      if (cmd === "close") citations = trailsCitationReport([id]);
      await (cmd === "block" ? block(id, reason) : close(id, reason));
      break;
    }
    case "status-set": {
      // The status is the LAST positional so a batch of ids can precede it.
      // statusSet checks it against the real statuses, so a forgotten status
      // (`status-set a b`) is an error rather than `b` taken as one.
      if (pos.length < 2) return usage();
      const from = flags.from;
      if (from === true) return usage();
      const ids = [...new Set(pos.slice(0, -1))];
      const status = pos[pos.length - 1] as StoryStatus;
      if (status === "done" || status === "closed") citations = trailsCitationReport(ids);
      await statusSet(ids, status, {
        from: (from as StoryStatus | undefined) ?? null,
      });
      break;
    }
    // Moving a story between RFCs is a markdown act (see rehome.ts): the file
    // moves, `rfc:` is rewritten, and ingest projects it. `--to` is a flag
    // rather than the last positional so a batch of ids stays unambiguous.
    case "rehome": {
      const to = str(flags, "to");
      const ids = [...new Set(pos)];
      if (!to || ids.length === 0) return usage();
      await rehome(ids, to, {
        reason: str(flags, "reason"),
        commit: flags["no-commit"] !== true,
      });
      break;
    }
    // An RFC's status is markdown-owned, so this rewrites frontmatter and
    // commits rather than touching the row (see rfc-status.ts).
    case "rfc-status": {
      if (pos.length < 2) return usage();
      await rfcStatusSet(pos[0], pos[1], {
        reason: str(flags, "reason"),
        commit: flags["no-commit"] !== true,
      });
      break;
    }
    // deps / deps-rfc are markdown-owned, so this rewrites frontmatter and
    // commits (see set-deps.ts). `pos[1] === ""` is an explicit clear; only a
    // missing csv with neither --add nor --remove is a usage error.
    case "set-deps":
    case "set-deps-rfc": {
      const id = pos[0];
      const list = (v: string): string[] =>
        v
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);
      const add = str(flags, "add");
      const remove = str(flags, "remove");
      const csv = pos[1];
      if (!id || (csv === undefined) === (add === null && remove === null)) return usage();
      await setDeps(
        id,
        cmd === "set-deps" ? "deps" : "deps-rfc",
        csv !== undefined
          ? { set: list(csv) }
          : { add: add === null ? [] : list(add), remove: remove === null ? [] : list(remove) },
        // `--no-commit ""` hands the clearing "" to the flag as its value, so
        // presence — not `=== true` — is what asks for no commit.
        { commit: flags["no-commit"] === undefined },
      );
      break;
    }
    case "stage": {
      if (pos.length < 2) return usage();
      await setStage(pos[0], pos[1]);
      break;
    }
    case "priority": {
      if (pos.length < 2) return usage();
      const raw = pos[1];
      await setPriority(pos[0], raw === "clear" ? null : Number(raw));
      break;
    }
    // Unlike rfc-status, a row write: RFC priority is DB-owned (see ingest.ts).
    case "rfc-priority": {
      if (pos.length < 2) return usage();
      const raw = pos[1];
      await setRfcPriority(pos[0], raw === "clear" ? null : Number(raw));
      break;
    }

    // ── sync ──
    case "ingest": {
      // `--to <sha>` ingests the tree as it stands, without first pulling
      // origin/main into it (CI's trailmap-gate job, on a throwaway database).
      const r = await ingest(typeof flags.to === "string" ? { to: flags.to } : {});
      console.log(
        `ingest ${r.from ? r.from.slice(0, 9) : "(initial)"}..${r.to.slice(0, 9)}: ` +
          `${r.created} created, ${r.updated} updated, ${r.closed} closed, ` +
          `${r.rfcsTouched} rfcs (${r.scanned} paths)`,
      );
      break;
    }
    case "export": {
      const r = await exportState({ commit: flags["no-commit"] !== true });
      console.log(
        r.committed
          ? `exported ${r.changed.length} stories -> ${r.sha?.slice(0, 9)}`
          : `exported ${r.changed.length} stories (no commit)`,
      );
      return 0;
    }
    case "reindex":
      break;

    default:
      console.error(`error: unknown command "${cmd}"`);
      return usage();
  }

  // Every mutation republishes the read-models btwhooks consumes.
  await publishReadModels();
  const report = await citations;
  if (report) console.error(report);
  return 0;
}

function usage(): number {
  console.error(USAGE);
  return 1;
}

try {
  process.exitCode = await main();
} catch (e) {
  if (e instanceof VerbExit) {
    process.exitCode = e.code;
  } else {
    console.error(`error: ${(e as Error).message}`);
    process.exitCode = 1;
  }
}
// Explicit: the connection pool would otherwise keep the event loop alive.
try {
  (await Base.leaseConnection()).disconnect();
} catch {
  /* already closed */
}
// `process.exit` discards whatever stdout still holds, and a write to a pipe
// is asynchronous where a write to a file is not — so `tasks list --json | jq`
// used to get the first 64 KiB and a truncated document. Drain before exiting.
// A reader that left early got a cut document, so that is not a success either.
const unwritten = await new Promise<Error | null | undefined>((resolve) => {
  process.stdout.once("error", resolve);
  process.stdout.write("", resolve);
});
if (unwritten) {
  console.error(`error: output cut short: ${unwritten.message}`);
  process.exitCode ||= 1;
}
process.exit(process.exitCode ?? 0);
