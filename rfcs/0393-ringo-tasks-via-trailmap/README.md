---
rfc: "0393-ringo-tasks-via-trailmap"
title: "ringo reaches tasks only through trailmap"
status: active
created: 2026-12-18
updated: 2026-12-20
owner: "@deanmarano"
packages: []
clusters:
  - trailmap-api-gaps
  - ringo-cutover
  - ringo-cleanup
related-rfcs:
  - "0136-trailmap"
  - "0061-ci-failures"
  - "0200-github-ingestion-in-trailmap"
---

# RFC 0393 — ringo reaches tasks only through trailmap

## Summary

ringo (the btwhooks Go server, repo `deanmarano/btwebooks`) reads tasks
**story and RFC state** straight out of `tasks.db`, and changes it by running
the tasks CLI under `tsx` against a bind-mounted checkout. This RFC makes
trailmap's loopback JSON API the only way ringo's spawn loop and fixers read or
write that state:

- Where trailmap has no API verb for an operation, it runs the existing tasks
  CLI from its own checkout. Behaviour stays identical without a TypeScript port.
- ringo's UI mutation buttons, which are soft-deprecated in favour of trailmap's
  pages, are deleted rather than ported.
- ringo's Go code that reads the DB as a second read model is deleted.

**`tasks.db` itself is not deleted, moved, or changed.** It stays the source of
truth, and trailmap reads and writes it. Only ringo's code paths into it
change.

ringo's own tables under trailmap's write protocol are untouched.

## Motivation

ringo's access to story and RFC state, inventoried in btwhooks `webhook/` on
2026-12-18:

| Access                                                                                                                                                                                                     | Call sites                                                         | trailmap today                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Index read: `loadTaskIndex` (`tasksdb.go:115`), DB with an `index.json` fallback                                                                                                                           | `spawnloop.go:1463`, `rfccharts.go:226`                            | `GET /index`                                                                                              |
| Event read: `taskEventLines` (`taskevents.go:90`) and `loadTaskEventsFromDB`; prod `TASKS_EVENTS_SOURCE=db`                                                                                                | `velocity.go:308`, `rfccharts.go:286`, `rfcmarks.go:121`           | `GET /events`                                                                                             |
| Bundle fetch through the CLI                                                                                                                                                                               | `spawnloop.go:1137`                                                | `GET /stories/next-bundle`                                                                                |
| Story prose for spawn prompts, read from `TASKS_DIR`                                                                                                                                                       | `spawnloop.go:1836,1942`                                           | `readDocument` exists; **no JSON route**                                                                  |
| Loop mutations: `release`, `done --pr`, `record-spawn`                                                                                                                                                     | `claimsweep.go:268`, `mergesweep.go:163`, `tasksingest.go:149,173` | `POST /stories/{release,done,record-spawn}`                                                               |
| Story creation: `new` for fixer stories in RFC 0061, then `SpawnStoryByID`                                                                                                                                 | `ci_fixer.go:321`, `statsfixer.go:148`                             | **missing**                                                                                               |
| Hourly `ingest`+`export`; ingest on merge and on `SpawnStoryByID` (`ingestTasksNow`, `spawnloop.go:3150`)                                                                                                  | `tasksingest.go:45–147`; prod `TASKS_INGEST_ON_MERGE=1`            | **missing**: no ingest/export port (`app/models/rfc-status.ts` header)                                    |
| UI mutations: `HandleRFCStatus`, `HandleRFCPriority`, `HandleRFCReadyDrafts` (`rfcs.go`); `HandleStoryReady`, `HandleStoryTop`, `HandleStoryClose`, `HandleSkip`→`deprioritize` (`spawnloop.go:3049–3240`) | —                                                                  | pages `rfc/:id/{status,priority,ready-drafts}`, `story/:id/{ready,top,close,…}`; `POST /stories/priority` |

Each row is a separate copy of the read model or a separate path into the DB.
The `tasksdb.go` header describes the bug class this causes: the agent reports
done, `tasks show` agrees, and ringo's page disagrees.

## Relationship to RFC 0136

0136 holds every cutover behind a build-out phase ("before anything moves or is
deleted"). This RFC **lifts that hold for the items below only**. That is an
owner decision (2026-12-18), recorded here because this RFC moves a schedule and
adds endpoints, which the hold would otherwise cover. Each overlapping 0136
story is handled as follows:

| 0136 story                                                                                         | Fate                                                                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `land-the-ringo-read-model-deletion` (blocked)                                                     | **Superseded** by `ringo-reads-via-trailmap`. Its branch `retire-the-go-read-model` is gone from btwebooks (no ref, worktree or commit). Closed by `ringo-routes-this-rfc-and-closes-superseded`.                                               |
| `move-authoring-and-ingest-into-trailmap` (blocked)                                                | **Narrowed** to the TypeScript port. This RFC moves only the caller: trailmap runs the CLI's `new`/`ingest` (`trailmap-serves-tasks-new-via-cli`, `trailmap-runs-tasks-sync`). A note was added to that story in this PR.                       |
| `move-export-and-its-schedule-into-trailmap` (blocked)                                             | **Narrowed** to the port. The hourly schedule and the on-merge trigger move here (`trailmap-runs-tasks-sync`). A note was added to that story in this PR.                                                                                       |
| `move-the-tasks-cli-into-trailmap` (blocked)                                                       | **Kept.** That story is the agents' CLI, which is a non-goal here. ringo calls HTTP directly, so nothing here depends on it.                                                                                                                    |
| `move-tracker-state-into-the-database`, `ringo-retries-tasks-db-writes-instead-of-dropping-events` | **Kept, compatible.** Those stories make ringo a table _owner_ under the write protocol through `taskswrite.go`. This RFC removes only ringo's _reads and CLI writes of story/RFC state_, so `taskswrite.go`, `TASKS_DB` and the DB mount stay. |
| `move-tasks-db-into-trailmap-storage`, `delete-the-published-index-and-events-json`                | **Kept**, still held.                                                                                                                                                                                                                           |

## Design

ringo uses the existing `TRAILMAP_API` (`http://trailmap.web:8080`, `fleet`
network) and the helpers in `webhook/trailmap.go`.

### trailmap additions

- **A checkout lock across processes.** `withCheckoutLock`
  (`app/models/rfc-status.ts:99`) is an in-process promise chain, and the tasks
  CLI takes no lock on the checkout. trailmap's web process (markdown acts) and
  its jobs (below) need a file lock on the `TASKS_DIR` checkout that both
  share.
- **Story body route.** `GET /stories/:id/body` returns `{ markdown, error }`
  through `readDocument`.
- **Story creation.** `POST /stories` runs the tasks CLI's `new` in trailmap's
  checkout, under the lock, and maps the CLI's exit code and stderr to the
  mutations API's `{ ok, error, exit_code }` shape. Every `newStory` behaviour
  (`src/authoring.ts`) comes with it unchanged, because it _is_ the CLI: the
  closed/superseded/non-active-RFC and retired-bucket refusals, validate and
  markdownlint, widening the README's `packages`/`clusters`, scratch-worktree
  authoring at `origin/main`, the commit and push, and the ingest.
- **Tasks sync job.** trailmap runs the CLI's `ingest` then `export` hourly,
  and `POST /tasks-sync` queues an ingest. The job is behind
  `TRAILMAP_TASKS_SYNC`, which defaults off, so the handoff is a switch (see
  Rollout).

### ringo changes

- **Reads.** The index, events, bundle and prompt story bodies come from
  trailmap. `TASKS_SOURCE=disk` restores the old path for one release. ringo's
  RFC and story pages (`rfcs.go:285`, `story.go:158–295`) keep reading markdown
  from the read-only checkout (see Non-goals).
- **Writes.** `release`, `done --pr`, `record-spawn` and `new` become
  `trailmapPost` calls, and `trailmapPost` returns the parsed `exit_code` along
  with `error`. Callers branch on the code; today they branch on CLI exit codes
  (for example, not-found vs. refused).
- **`record-spawn`** stops being gated on `TASKS_INGEST_ON_MERGE`
  (`tasksingest.go:150,174`). That variable goes away, and the gate would
  otherwise silently stop provenance.
- **`ingestTasksNow`** in `SpawnStoryByID` is deleted. The CLI's `new` already
  ingests the story it files, so the follow-up spawn finds it.
- **The UI mutation handlers** are deleted. Breaking RFC and story mutation from
  ringo's UI is acceptable because the UI is soft-deprecated (owner decision,
  2026-12-18). Skip stays and keeps advancing the loop in memory
  (`markSpawned`). Its deprioritize becomes `POST /stories/priority`, because
  without it a skipped story is offered again next tick.

### Timeouts, retries and outages

- `POST /stories` gets a 120s client timeout. The CLI's `new` pushes, and ringo
  allows 90s for a mutation today (`tasksMutationTimeout`). The other routes
  keep 5s, and `POST /tasks-sync` answers 202 at once.
- **`new` is never queued.** It fails back to the caller. The stats-fixer
  retries on its next `CheckOnce`. The CI-fixer files only on the `create`
  action (first red after green, `ci_fixer.go` ~225–268), so it gains a retry:
  while main stays red and `FixerStoryID` is empty, each later red re-raises
  `create`. Both fixers treat "already exists" as success (keep `FixerStoryID`
  and spawn), so a filing that timed out but landed is adopted, not lost.
- `done` and `release` that fail because trailmap is unreachable are queued in
  memory and retried with backoff. If ringo restarts, the daily merge sweep and
  the claim sweep recover them, as they do today. `record-spawn` stays
  best-effort, as it is today.
- While `GET /index` fails, the loop does not spawn and logs once per outage.

## Non-goals

- **`tasks.db`:** not deleted, moved or changed. Moving it is 0136's held
  `move-tasks-db-into-trailmap-storage`.
- **ringo's read-only pages and their markdown reads:** they keep using the
  read-only checkout ringo needs for worktree provisioning anyway. Retiring the
  pages belongs to 0136.
- **Agent-side tasks access:** spawn prompts still tell agents to run `pnpm tasks
claim` and `scripts/refine-done.sh`. ringo never calls `claim`. That is 0136's
  `move-the-tasks-cli-into-trailmap`.
- **ringo-owned tables, `TASKS_DB` and the DB mount:** see the 0136 table.
- **Porting `new`, `ingest` or `export` to TypeScript:** 0136's narrowed
  stories.

## Alternatives considered

- **Port `tasks new` natively in trailmap:** the first draft of this RFC. The
  real `newStory` does far more than writing a file (see Design), so a port is
  too large for 300 LOC and is likely to drift. Shelling out keeps behaviour
  identical.
- **Port the UI mutations to new JSON routes:** trailmap's pages already provide
  these actions, and ringo's UI is soft-deprecated.
- **Keep ringo's read model and drop only the CLI:** a second copy of the read
  model keeps the bug class above.

## Rollout

**Story routing.** Stories prefixed `trailmap-` are implemented in
`blazetrailsdev/trailmap` and go through the loop: `STORY_REPOS` routes this RFC
there. The other stories are in `deanmarano/btwebooks`, which has no GitHub
remote and lands by a commit to `main` plus a dokku deploy. They are born
`blocked` with a `blocked-by` reason that says so, as 0136 does for btwebooks
work, so neither the loop nor "ready drafts" can dispatch them. An operator
unblocks one and works it in a session.

1. `ringo-routes-this-rfc-and-closes-superseded`: set `STORY_REPOS`, close the
   superseded 0136 story, and promote the trailmap stories one at a time.
2. trailmap gaps: `trailmap-checkout-lock-across-processes`, then
   `trailmap-story-body-json-route`, `trailmap-serves-tasks-new-via-cli` and
   `trailmap-runs-tasks-sync`.
3. ringo cutover: `ringo-reads-via-trailmap`,
   `ringo-loop-mutations-via-trailmap` (includes the sync handoff),
   `ringo-delete-ui-task-mutations`.
4. Cleanup: `ringo-drop-direct-tasks-access`, then
   `trailmap-revendor-ringo-after-read-model-deletion`.

**Sync handoff, in one window:** deploy ringo with `StartTasksSync` disabled and
merges calling `POST /tasks-sync`, then set `TRAILMAP_TASKS_SYNC=1` on trailmap.
At no point do both containers run the schedule.

## Verification

- `grep -nE 'loadTaskIndex|taskEventLines|loadTaskEventsFromDB|runTasksCLI|tasksCLICommand|TASKS_EVENTS_SOURCE|TASKS_INGEST_ON_MERGE' webhook/*.go`
  in btwhooks returns 0 non-test hits.
- `dokku config:show btwhooks` has no `TASKS_EVENTS_SOURCE` or
  `TASKS_INGEST_ON_MERGE`, and has no `tsx` invocation in `ps` output during a
  merge.
- For 48h after cutover:
  - agents' claims are completed by ringo's `done` and released by its claim
    sweep;
  - a forced red on main files and spawns a CI-fixer story through
    `POST /stories`;
  - the hourly `state: sync` commits come from trailmap only;
  - no story's status differs between `tasks show` and ringo's backlog page.
- trailmap's `pnpm test` (including the write-protocol test) is green after the
  re-vendor.

## Open questions

None open. Resolved while drafting and in review:

1. **Stories in two repos:** handled by the routing in Rollout. btwebooks stories
   are born `blocked` for an operator.
2. **Overlap with RFC 0200 (tasks#288):** none. 0200 is about GitHub events and
   is postponed.
3. **Overlap with 0136:** handled in the table in Relationship to RFC 0136.
4. **Outage behaviour:** see Timeouts, retries and outages.

## Changelog

- 2026-12-18: initial RFC
- 2026-12-18: rescoped after self-review. UI mutations are deleted, not ported;
  added the `new` verb; superseded 0136's lost read-model branch.
- 2026-12-18: review round 2: CI-fixer retry for `new`; all trailmap stories
  promoted up front; vendoring description corrected.
- 2026-12-18: stated explicitly that `tasks.db` is kept; fixed a stale alternative.
- 2026-12-18: review round 1:
  - declared the 0136 overlap per story, and lifted the hold for these items
    only;
  - kept `taskswrite.go`, `TASKS_DB` and the mount for ringo-owned tables;
  - replaced the native `new` port with a CLI shell-out;
  - added `HandleStoryTop` and Skip, the `record-spawn` gate, the fate of
    `ingestTasksNow`, a lock across processes, the sync handoff, timeouts and
    `new` retry, `exit_code` parsing, page markdown reads, the re-vendor story,
    and an owned story for the manual steps;
  - btwebooks stories are born `blocked`.
