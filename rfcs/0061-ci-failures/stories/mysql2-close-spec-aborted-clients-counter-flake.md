---
title: "mysql2 close spec flakes when another connection moves the server-wide Aborted_clients counter"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11820
claim: "2026-12-24T20:14:52Z"
assignee: "ar-shard-queue-refused-leg-takes-static-share"
blocked-by: null
closed-reason: null
---

## Context

`packages/mysql2/test/client.test.ts:152` ("should terminate connections when calling close") failed once on trails#11779, in Active Record MariaDB Tests (3), on a PR that does not touch `packages/mysql2`. The assertion at `client.test.ts:172` reads `SHOW STATUS LIKE 'Aborted_%'` before and after the block, and `Aborted_clients` moved from 31 to 32. `Aborted_connects` did not move.

`Aborted_clients` counts for the whole server, so any other connection dropped inside the block's window fails the test. The gem has the same assertion at `vendor/mysql2/0.5.6/spec/mysql2/client_spec.rb:209-234`, but RSpec runs it in one serial process against a server nothing else uses. The CI lane runs it on a MariaDB server that other projects' forks use too.

The connection that moved the counter was not identified. The server log in that job shows two groups of aborts near the failure:

- 3:46:32-3:46:40, clients at 172.18.0.1 on the `activerecord_unittest_<run>_<n>` databases: Active Record forks exiting with connections open.
- 3:46:47-3:46:50, connections 591-596, 604 and 607 at `localhost` on `activerecord_unittest`. That is the database `packages/mysql2/test/spec-helper.ts:16-25` connects to, so these may be the mysql2 suite's own clients. The test at `client.test.ts:67`, which runs `KILL` on its own connection, is one candidate.

## Acceptance criteria

- The connection whose abort lands in the window is identified, with the evidence in the PR body.
- If it is one of the mysql2 suite's own clients, that client closes as the gem's does (`mysql_close` sends `COM_QUIT`) and the server has registered it before the next test starts. If it comes from another project, the mysql2 specs run when nothing else is connected to that server, as RSpec runs them.
- The test keeps its name and its `Aborted_%` assertion, as in `client_spec.rb:209-234`. It is not skipped, retried or loosened.
- `client.test.ts` passes 20 times in a row on MariaDB under the CI lane's conditions.
