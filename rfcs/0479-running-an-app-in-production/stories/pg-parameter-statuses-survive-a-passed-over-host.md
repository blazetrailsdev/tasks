---
title: "pg: clear parameter statuses when a connect moves to another host"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12210
claim: "2027-01-02T10:51:40Z"
assignee: "pg-parameter-statuses-survive-a-passed-over-host"
blocked-by: null
closed-reason: null
---

## Context

`Connection#parameterStatuses` (`packages/pg/lib/connection.ts:102`) is filled by `listen` (`packages/pg/lib/engine/node-pg.ts:867`) and never cleared when a connect moves to another host. So a setting reported only by a server that `target_session_attrs` passed over is still read on the connection that is kept.

`escape_string` and `escape_bytea` read `standard_conforming_strings` from it (`connection.ts:1590`, `:1603`), and `:568` reads `client_encoding`. If the first server reports `standard_conforming_strings=off` and the second, such as a pooler, does not report it, strings are escaped for the wrong server.

Measured with pg 1.7.0 / libpq 18.0.6 and two fake servers, where only the first reports `only_first`: the gem's `parameter_status("only_first")` (`vendor/pg/v1.6.3/ext/pg_connection.c`, `pgconn_parameter_status`) is `nil`, because libpq frees the statuses before it tries the next host. The port still holds `"x"`.

## Acceptance criteria

- [ ] `parameterStatuses` and `sversion` hold only what the current server reported, after a host is passed over and after `reset`.
- [ ] Messages that arrive late from a connection that was passed over do not change them.
- [ ] A test with two servers, `target_session_attrs=read-write` and a setting only the first reports, which fails on the current code.
