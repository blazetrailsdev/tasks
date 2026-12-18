---
rfc: "0000-ringo-tasks-via-trailmap"
title: "ringo reaches tasks only through trailmap"
status: draft
created: 2026-12-18
updated: 2026-12-18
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

# RFC — ringo reaches tasks only through trailmap

## Summary

ringo (the btwhooks Go server, repo `deanmarano/btwebooks`) reads tasks state
straight out of `tasks.db`, and changes it by running the tasks CLI under `tsx`
against a bind-mounted checkout. trailmap already serves the read model and
most mutation verbs over its loopback JSON API. This RFC makes that API the
only way ringo's spawn loop and fixers read or write task state. It deletes,
rather than ports, the mutation buttons in ringo's UI, which is soft-deprecated
in favour of trailmap's pages. It also deletes ringo's SQLite and CLI code.

## Motivation

ringo's direct tasks access, inventoried in btwhooks `webhook/` on 2026-12-18:

| Access                                                                                                                                                                             | Call sites                                               | trailmap today                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Index read: `loadTaskIndex` (`tasksdb.go:115`), DB with an `index.json` fallback                                                                                                   | `spawnloop.go:1463`, `rfccharts.go:226`                  | `GET /index`                                                                                                   |
| Event read: `taskEventLines` (`taskevents.go:90`), prod `TASKS_EVENTS_SOURCE=db`                                                                                                   | `velocity.go:308`, `rfccharts.go:286`, `rfcmarks.go:121` | `GET /events`                                                                                                  |
| Bundle fetch through the CLI                                                                                                                                                       | `spawnloop.go:1137`                                      | `GET /stories/next-bundle`                                                                                     |
| Story prose read from `TASKS_DIR/<file_path>` for spawn prompts                                                                                                                    | `spawnloop.go:1836,1942`                                 | `readDocument` exists (`app/models/concerns/document.ts`); **no JSON route**                                   |
| Loop mutations: `release` (`claimsweep.go:268`), `done --pr` (`mergesweep.go:163`), `record-spawn` (`tasksingest.go:149,173`)                                                      | —                                                        | `POST /stories/{release,done,record-spawn}`                                                                    |
| Story creation: `new` for CI-fixer and stats-fixer stories (`ci_fixer.go:321`, `statsfixer.go:148`)                                                                                | —                                                        | **missing**                                                                                                    |
| Hourly `ingest`/`export` and ingest-on-merge (`tasksingest.go:94–147`; prod `TASKS_INGEST_ON_MERGE=1`)                                                                             | —                                                        | **missing**: trailmap has no ingest port (`app/models/rfc-status.ts` header)                                   |
| UI mutations: `HandleRFCStatus`, `HandleRFCPriority`, `HandleRFCReadyDrafts` (`rfcs.go`), `HandleStoryReady`, `HandleStoryClose`, Skip → `deprioritize` (`spawnloop.go:3050–3240`) | —                                                        | trailmap pages already serve these (`rfc/:id/{status,priority,ready-drafts}`, `story/:id/{ready,close,top,…}`) |
| Dead code: `taskswrite.go`'s `tasksWriter`                                                                                                                                         | no callers                                               | —                                                                                                              |

Each row is a separate copy of the read model or a separate path into the DB.
Together they are why ringo's container needs the tasks checkout, its
`node_modules` and the DB mount. The `tasksdb.go` header describes the bug
class this causes: the agent reports done, `tasks show` agrees, and ringo's page
disagrees.

RFC 0136 already planned the read half, as `land-the-ringo-read-model-deletion`
(blocked). Its branch, `retire-the-go-read-model`, no longer exists in
btwebooks (no ref, worktree or commit as of 2026-12-18), so that work starts
over here.

## Design

ringo uses the existing `TRAILMAP_API` (`http://trailmap.web:8080` on the
`fleet` docker network) and the `trailmapGet`/`trailmapPost` helpers in
`webhook/trailmap.go`.

### trailmap additions

- **Story body route.** A loopback JSON route returns a story's markdown body
  through `readDocument`, frontmatter removed.
- **Story creation.** `POST /stories` ports `tasks new <rfc> <id> --title
--status --priority [--body-file|body] [--allow-empty]` as a markdown act, the
  same way `app/models/rfc-status.ts` ports `rfc-status`: write the file,
  commit and push under `withCheckoutLock`, then write the row. A story that
  already exists answers with the CLI's "already exists" refusal, which
  `statsfixer.go` depends on to adopt an earlier filing.
- **Tasks sync job.** trailmap runs the tasks CLI's `ingest` hourly and
  `export` against its own `TASKS_DIR` checkout (trailmap already commits
  there), and exposes `POST /tasks-sync` for ringo's on-merge trigger. Porting
  ingest to trailmap is out of scope.

### ringo changes

- Reads (index, events, bundle, story body) come from trailmap. For one
  release, `TASKS_SOURCE=disk` restores the old path so the change can be
  reverted with a config change.
- Loop mutations (`release`, `done --pr`, `record-spawn`, `new`) become
  `trailmapPost` calls. Each keeps the meaning of the CLI's exit codes; for
  example, claim and release keep "lost the race" distinct from "pick another".
- UI mutation handlers are **deleted**. Their buttons become links to the
  matching trailmap page. Breaking RFC and story mutation from ringo's UI is
  acceptable because that UI is soft-deprecated (owner decision, 2026-12-18).

### When trailmap is unreachable

Today a trailmap outage only blanks the refine and audit views. After this
RFC it also stops spawning and story filing. The loop must:

- not spawn while `GET /index` fails, and log once per outage, not once per tick;
- queue `done`, `release` and `new` in memory and retry them with backoff, so a
  merge that lands during an outage is not lost. The daily merge sweep recovers
  anything lost if ringo restarts.

## Non-goals

- **ringo's read-only pages:** they keep rendering, now from trailmap data;
  retiring them belongs to RFC 0136.
- **Agent-side tasks access:** spawn prompts still tell agents to run `pnpm
tasks claim` and `$TASKS_DIR/scripts/refine-done.sh` on the host. Agents are
  not ringo.
- **Worktree provisioning:** ringo still runs tasks' `scripts/start-worktree.sh`.
  That handles the repo, not task state, so ringo keeps a read-only tasks checkout.
- **Moving `tasks.db` or deleting `index.json`/`events.json`:** these are 0136's
  `move-tasks-db-into-trailmap-storage` and
  `delete-the-published-index-and-events-json`, which are held behind 0136's
  build-out phase.
- **Porting ingest/export to TypeScript in trailmap:** shelling out to the CLI is
  enough to move ownership.

## Alternatives considered

- **Keep the DB mount and drop only the CLI:** keeps two copies of the read
  model and the bug class above.
- **Port the UI mutations to new JSON routes:** this was the first draft of this
  RFC. Not worth it, because trailmap's pages already provide the same actions.
- **Wait for 0136's hold to lift:** that hold covers moving and deleting
  trailmap-side stores. This RFC moves only consumers onto endpoints that are
  already live, so it does not depend on the build-out phase.

## Rollout

Story repos: the trailmap stories are implemented in `blazetrailsdev/trailmap`
(`STORY_REPOS` routes this RFC there once it is numbered). The `ringo-*`
stories are in `deanmarano/btwebooks`, which has no GitHub remote and lands
by commit to `main` plus a dokku deploy. Those stories stay `draft` so the loop
never spawns them. An operator session claims them by hand.

1. trailmap gaps: `trailmap-story-body-json-route`,
   `trailmap-new-story-endpoint`, `trailmap-runs-tasks-sync`
2. ringo reads: `ringo-reads-via-trailmap`. At merge, close 0136's
   `land-the-ringo-read-model-deletion` as superseded.
3. ringo writes: `ringo-loop-mutations-via-trailmap`,
   `ringo-delete-ui-task-mutations`
4. Cleanup: `ringo-drop-direct-tasks-access`

## Verification

- `grep -nE 'tasksDBPath|loadTaskIndex|runTasksCLI|tasksCLICommand|TASKS_EVENTS_SOURCE' webhook/*.go`
  in btwhooks returns 0 non-test hits.
- `tasksdb.go`, `taskswrite.go`, `taskevents.go` and `tasksingest.go`'s CLI
  runner are deleted.
- `dokku config:show btwhooks` has no `TASKS_EVENTS_SOURCE`, `TASKS_DB` or
  `TASKS_INGEST_ON_MERGE`.
- For 48h after cutover, the loop claims, completes and releases stories, the
  CI-fixer files at least one story through `POST /stories` (or a forced test
  red does), and no story's status differs between `tasks show` and ringo's
  backlog page.

## Open questions

None open. Resolved while drafting:

1. **Stories in two repos:** resolved by the routing in Rollout. The trailmap
   stories go through the loop and the btwebooks stories are worked by an operator.
2. **Overlap with RFC 0200 (tasks#288):** none. 0200 is about GitHub events, not
   tasks ingest, and it is postponed.
3. **Outage behaviour:** stop spawning, and queue and retry writes (see Design).
   A cached `/index` is not needed, because ringo's pages are soft-deprecated.

## Changelog

- 2026-12-18: initial RFC
- 2026-12-18: rescoped after review. UI mutations are deleted instead of
  ported; added the missing `new` verb (CI-fixer/stats-fixer) and trailmap's
  lack of an ingest port; folded in 0136's lost read-model branch; resolved
  the open questions.
