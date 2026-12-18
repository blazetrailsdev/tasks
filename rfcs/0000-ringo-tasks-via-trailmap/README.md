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
---

# RFC — ringo reaches tasks only through trailmap

## Summary

ringo (the btwhooks Go server) reads tasks state straight out of `tasks.db`
(with `index.json`, `events.json` and the git log as fallbacks) and changes it
by running the tasks CLI under `tsx` against a bind-mounted checkout. trailmap
already serves a loopback JSON API that copies that read model and those mutation verbs.
This RFC makes trailmap the only way ringo reads or writes task state, fills the
few gaps in the API, and deletes ringo's SQLite and CLI code.

## Motivation

Inventory of ringo's direct tasks access (btwhooks `webhook/`, 2026-12-18):

- **Index reads.** `loadTaskIndex` (`tasksdb.go:115`) opens the tasks DB in the
  git common dir and falls back to `index.json`; called from
  `spawnloop.go:1463` and `rfccharts.go:226`. It must reproduce `readmodel.ts`
  exactly. That is the same shape trailmap's `GET /index` already serves.
- **Event reads.** `taskEventLines` (`taskevents.go:90`) uses one of four sources
  (`TASKS_EVENTS_SOURCE` = git | db | json | auto); used by `velocity.go:308`,
  `rfccharts.go:286`, `rfcmarks.go:121`. trailmap serves `GET /events`.
- **Mutations.** `runTasksCLIFor` (`spawnloop.go:1162`) runs `tsx src/cli.ts`
  for done `--pr`, release, status-set (incl. `--from draft` over several ids,
  `rfcs.go:1312`), priority, close, record-spawn, rfc-status
  (`rfcs.go:1218`) and rfc-priority. trailmap's `POST /stories/*` covers the
  story verbs; **rfc-status and rfc-priority have no API route**.
- **Bundle fetch** through the CLI (`spawnloop.go:1137`). trailmap has
  `GET /stories/next-bundle`.
- **Story prose.** Spawn prompts read `tasksDir/<FilePath>` from disk
  (`spawnloop.go:1836,1942`). `GET /stories/:id` returns the readmodel shape
  with **no body**.
- **Ingest/export cron** (`tasksingest.go:94–124`) runs `tasks ingest` /
  `tasks export` hourly from inside ringo.
- **Dead code.** `taskswrite.go`'s `tasksWriter` has no callers.

Each of these is a separate copy of the read model, a separate path to the DB, and a reason
ringo's container needs the tasks checkout, its `node_modules`, and the DB
bind-mounted. `tasksdb.go`'s header comment describes the bug class this
causes: the agent reports done, `tasks show` agrees, ringo's page disagrees.

## Design

trailmap is the only reader and writer of task state for ringo. ringo talks to it
over the existing `TRAILMAP_API` (`http://trailmap.web:8080`, the `fleet`
docker network) using the existing `trailmapGet` / `trailmapPost` helpers.

### trailmap API additions

- `POST /rfcs/status` (`rfc-status <rfc> <status> [--reason]`) and
  `POST /rfcs/priority` (`rfc-priority <rfc> <n|clear>`), with the same
  semantics and error JSON as the CLI verbs.
- `POST /stories/status-set` accepts several ids and `--from`, matching
  `tasks status-set <ids…> ready --from draft` (if it does not already).
- Story prose: `GET /stories/:id?body=1` (or a sibling route) returns the
  markdown body that spawn prompts embed.
- Ingest/export move to a trailmap-side job, so ringo no longer runs them.

### ringo changes

- `loadTaskIndex` → `GET /index`; `taskEventLines` → `GET /events`. For one
  release a `TASKS_SOURCE=disk` flag keeps the old path so the cutover can be
  reverted with a config change.
- `runTasksCLIFor` → one `trailmapPost` per verb. trailmap's mutations controller
  keeps the CLI's distinction between "lost the race" and "pick another story",
  and the claim path must keep acting on it.
- Prompt building reads story bodies and bundles from trailmap.

### Availability

Today a trailmap outage only blanks the refine and audit views. After this
change it also stops claims and completions, so the spawn loop must handle it:
when trailmap is unreachable it does not spawn, logs once per outage, and
retries on its normal tick. Mutations that fail (e.g. done after a merge) are
retried, not dropped. The 5s `trailmapClient` timeout is reviewed per call.

## Non-goals

- **Agent-side tasks access:** prompts still tell agents to run
  `$TASKS_DIR/scripts/refine-done.sh`; agents run on the host with a checkout.
  Moving them is a follow-up.
- **Worktree provisioning:** ringo still runs tasks' `scripts/start-worktree.sh`
  to create checkouts. That handles the repo, not task state, so ringo keeps a
  tasks checkout.
- **Changing the read-model shapes:** `/index` and `/events` stay
  `readmodel.ts` verbatim.

## Alternatives considered

- **Keep the DB bind-mount, drop only the CLI:** still leaves two copies of the
  read model and the bug class above.
- **ringo talks to GitHub/tasks repo directly (git-log era):** the slow,
  derivative path the SQLite cutover moved away from.

## Rollout

1. API gaps in trailmap: `trailmap-rfc-mutation-endpoints`,
   `trailmap-story-body-endpoint`
2. ringo reads: `ringo-reads-index-and-events-from-trailmap`
3. ringo writes: `ringo-mutations-via-trailmap`,
   `ringo-prompts-from-trailmap`
4. Ingest/export to trailmap: `trailmap-owns-ingest-export`
5. Cleanup: `ringo-drop-direct-tasks-access`

## Verification

- `grep -nE 'tasksDBPath|loadTaskIndex|runTasksCLI|tasksCLICommand|TASKS_EVENTS_SOURCE' webhook/*.go`
  in btwhooks returns 0 non-test hits.
- `tasksdb.go`, `taskswrite.go`, `taskevents.go` are deleted.
- The btwhooks container has no tasks DB mount and no `tsx` in its tasks
  checkout's path, and the spawn loop claims, completes and releases stories
  for 48h with no done/claim drift between `tasks show` and ringo's pages.

## Open questions

1. **Stories span two repos.** `STORY_REPOS` routes a whole RFC to one repo,
   but this RFC's stories are in trailmap and btwhooks. Options: split into two
   RFCs, add per-story repo routing, or work the trailmap stories by hand.
   Recommendation: per-story `repo:` override is the general fix, but splitting
   is cheaper now.
2. **Interaction with tasks#288 (GitHub ingestion):** that RFC has trailmap
   ingest and ringo audit. Does `trailmap-owns-ingest-export` fold into it?
3. **Outage behavior:** is "stop spawning while trailmap is down" right, or
   should ringo keep a read-only cached `/index` for its pages?

## Changelog

- 2026-12-18: initial RFC
