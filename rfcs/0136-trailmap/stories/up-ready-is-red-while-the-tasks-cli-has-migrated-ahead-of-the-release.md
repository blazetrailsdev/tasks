---
title: "/up/ready is red for as long as the tasks CLI has migrated tasks.db ahead of the deployed trailmap"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trailmap#236
claim: "2026-12-02T23:16:58Z"
assignee: "a-same-second-audit-post-is-answered-as-a-replay-and-dropped"
blocked-by: null
closed-reason: null
---

## Context

`app/controllers/probes-controller.ts:355` (`headCheck`) fails `/up/ready` whenever `schema_migrations` differs from the last file in `db/migrate`, in either direction; line 369 only words the two cases differently ("the database is ahead of this release" / "a migration did not run").

The task domain's live `tasks.db` is migrated by the tasks CLI, never by a trailmap deploy (`config/database.ts`, `databaseTasks: false`). So a trailmap PR that adds a `db/migrate` file needs the same migration merged and run in the tasks repo first, and from that moment until the trailmap release is deployed, production answers 503 on `/up/ready` and `scripts/smoke-prod.sh --tier 1` (line 152) fails.

Observed on trailmap#232 / tasks#391 (`20261201000015_create_rfc_sessions`): tasks#391 merged 2026-12-02 15:49Z, #232 merged 16:24Z, and for that whole window (plus the deploy) production reported `{"status":"unready","failing":["migrations"],"expected":20261120000014,"actual":20261201000015}` while serving every page correctly. The PR body's "Merge order" section could only describe the red window, not avoid it. The reverse order is worse: a release whose model reads a table the database does not have.

Expected shape: the required merge order (database first, then the release) does not turn readiness red. A database ahead of the release by migrations the release does not know is the normal, safe half of a two-repo rollout; a database BEHIND the release is the defect the check exists for.

## Acceptance criteria

- `/up/ready` stays 200 when `schema_migrations` is ahead of `db/migrate`'s head, and still reports both versions and says the database is ahead (a warning in the check's body, not a member of `failing`).
- `/up/ready` is still 503 when the database is behind the release's head, or has no version.
- `scripts/smoke-prod.sh --tier 1` passes in the ahead case and prints the ahead note.
- `rails/` gets the same rule in the same PR, with a test on each side for ahead, equal and behind.
- docs/deploy.md states the merge order for a task-domain migration (tasks repo first, migrate, then trailmap) in one place.
