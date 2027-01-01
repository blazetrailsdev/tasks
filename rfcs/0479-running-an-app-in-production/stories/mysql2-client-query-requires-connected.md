---
title: "Mysql2::Client#query calls REQUIRE_CONNECTED (client.c:856)"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["mysql2"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12142
claim: "2027-01-01T00:21:40Z"
assignee: "mysql2-client-connect-passes-only-the-gems-connect-arguments"
blocked-by: null
closed-reason: null
---

## Context

`Mysql2::Client#query` begins with `REQUIRE_CONNECTED(wrapper)`
(`vendor/mysql2/0.5.6/ext/mysql2/client.c:856`, macro at `:35-39`), so a query on a
client that has observed a lost connection, or was closed, raises
`Mysql2::Error "MySQL client is not connected"` unless `reconnect_enabled`.
trails' `Client#_query` (`packages/mysql2/lib/client.ts`) never calls
`requireConnected()`: it reconnects when `reconnect` and `isClosed()`, and
otherwise sends the command, which fails with CR_SERVER_GONE_ERROR. Surfaced in
review on trails#11244, which ported `CONNECTED` as the `connected` field.

## Acceptance criteria

- `_query` calls `requireConnected()` at the position `client.c:856` does, after
  the reconnect arm that keeps `:reconnect` clients working.
- A test: after `close()`, and after an observed server-gone failure, `query`
  raises "MySQL client is not connected" on a non-reconnect client.
- Adapter tests in `packages/activerecord/test/cases/adapter.test.ts` still pass
  on both MariaDB lanes (Rails maps "not connected" to `ConnectionNotEstablished`,
  `mysql2_adapter.rb:175-180`).

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: `_query` (`packages/mysql2/lib/client.ts:1109`) reconnects when `reconnect` is on, and otherwise still never calls `requireConnected()`.
