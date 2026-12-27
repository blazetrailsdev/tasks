---
title: "prepare_all metadata test times out at 5s in the MariaDB lane"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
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

## Finding

7.4s was a slow runner, not a wait in the port. Measured on 2026-12-27, `prepareAll` in this test takes 57 to 97ms
(median 66ms) over 26 runs, of which about 40ms is CPU time. With both databases on tmpfs the median is 41ms, so most of the
rest is SQLite syncing its files. A cold first run on a machine with a load of about 110 on 24 cores took 433ms:
124ms in the `initialize_database` step, 27ms in `db_configs_with_versions`, and 191ms and 89ms in the two migrations. No step
has a fixed delay, and the body matches `database_tasks.rb:174-206` line for line. The reported 7387ms is itself past the 5000ms
timer, so the event loop was not running when that timer was due.
