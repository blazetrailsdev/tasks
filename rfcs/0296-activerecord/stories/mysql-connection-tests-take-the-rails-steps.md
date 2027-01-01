---
title: "mysql-connection-tests-take-the-rails-steps"
status: draft
updated: 2027-01-01
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Some Rails-named MySQL adapter tests do not take the steps Rails takes. They pass,
but they test a different setup.

- `packages/activerecord/test/cases/adapters/mysql2/mysql2-adapter.test.ts`,
  "reconnection error": builds `new Mysql2Adapter({ socket: "/dev/null", ... })`
  and never has a raw connection. Rails passes a fake raw connection, a logger,
  `nil` and the config through the four-argument constructor, then calls
  `reconnect!`, so the adapter drops a live client first
  (`vendor/rails/v8.1.4.1/activerecord/test/cases/adapters/mysql2/mysql2_adapter_test.rb:21-44`).
- `packages/activerecord/test/cases/adapters/abstract-mysql-adapter/connection.test.ts`,
  the three "after timeout" tests and the wait timeout, character set, strict mode
  and session variable tests: each builds its own `new Mysql2Adapter(...)`. Rails
  uses the leased `@connection` with `cause_server_side_disconnect`
  (`vendor/rails/v8.1.4.1/activerecord/test/cases/adapters/abstract_mysql_adapter/connection_test.rb:34-54`,
  `:259-262`), and `run_without_connection` with `establish_connection` for the
  config tests (`:74-80`).
- "wait timeout as url" builds the hash with `ConnectionUrlResolver`. Rails merges
  a `"url"` key into the config (`:82-84`).
- "no automatic reconnection after timeout" is skipped on MariaDB; Rails has no
  such skip on that test.
- "read timeout exception" builds an adapter directly. Rails uses
  `establish_connection` with the arunit config
  (`mysql2_adapter_test.rb:267-277`).

Seen while moving these tests off the npm `uri` option in trails#12142.

## Acceptance criteria

- Each test above takes the Rails steps: the leased connection with a private
  `causeServerSideDisconnect`, `runWithoutConnection` with
  `Base.establishConnection`, or the fake raw connection.
- The MariaDB skip on "no automatic reconnection after timeout" is gone.
- Test names are unchanged, and both MariaDB lanes pass.
