---
title: "prepare_all metadata test times out at 5s in the MariaDB lane"
status: draft
updated: 2026-12-25
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/tasks/database-tasks-migrate-all-metadata.trails.test.ts:81`,
"prepare_all does not create ar_internal_metadata when use_metadata_table is false", timed out once in the
`Active Record MariaDB Tests (prepared statements) (1)` job:
<https://github.com/blazetrailsdev/trails/actions/runs/51717360176/job/159875818251> (trails#11825, whose diff touches no
Active Record runtime code).

- The test ran 7387ms against the 5000ms default; `migrate_all`, its sibling in the same file, took 566ms in that run.
- The file only opens two sqlite3 databases in a temp directory, so the MariaDB server is not what it waits on.
- A second failure followed: `packages/activerecord/test/cases/helper.ts:135` reported
  `ActiveRecord::Base (sqlite3:/tmp/trails-migrate-all-meta-…/primary.sqlite3)` left in the writing list. It names this
  test's own database, so it most likely follows from the timeout.

The cause is not known: seen once, and not reproduced locally. The body under test is `DatabaseTasks.prepareAll`, Rails'
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/tasks/database_tasks.rb:174-206`. It does more than `migrate_all`:
it initializes each database first (`:178-182`), then migrates in a temporary pool per config (`:184-194`).

## Acceptance criteria

- The time `prepareAll` takes in this test is measured and split by step, and the story records whether 7.4s was a slow
  runner or a wait in the port.
- If the port waits or does work Rails does not, `prepareAll` is converged on `database_tasks.rb:174-206`.
- If it was only a slow runner, the test gets a timeout that fits the measured time, with its name unchanged.
- A timed-out run of this test does not leave its pool behind to fail `helper.ts:135` as well.
