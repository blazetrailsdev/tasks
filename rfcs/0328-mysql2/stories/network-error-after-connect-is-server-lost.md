---
title: "network-error-after-connect-is-server-lost"
status: draft
updated: 2027-01-02
rfc: "0328-mysql2"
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

A connection that dies after it was made can be reported as a failed connect. In `packages/mysql2/lib/client.ts`, `CR_ERRNOS` maps `ETIMEDOUT`, `EHOSTUNREACH`, `ENETUNREACH` and `ECONNREFUSED` to `CR_CONN_HOST_ERROR`. Since trails#12189, `raiseMysql2Error` takes every error with `syscall === "connect"` first, so an error with `syscall: "read"` or `"write"` is what reaches those rows. The reviewer of trails#12189 passed it an `ETIMEDOUT` and an `EHOSTUNREACH` with `syscall: "read"`: both gave 2002, `Can't connect to server on 'db' (110)` / `(113)`. main had the same mapping, as 2003.

Connector/C v3.4.5 sets `CR_SERVER_LOST` (2013) for a failed read, whatever the errno (`libmariadb/mariadb_lib.c:217-228`). The gem passes `mysql_errno` through (`vendor/mysql2/0.5.6/ext/mysql2/client.c:263-277`). The number is observable: Active Record translates 2013 to `ConnectionFailed` by number and has no arm for 2002 (`packages/activerecord/lib/connection-adapters/abstract-mysql-adapter.ts:1160-1167`).

## Acceptance criteria

- [ ] `ETIMEDOUT`, `EHOSTUNREACH` and `ENETUNREACH` raised after the connect give `Mysql2::Error::ConnectionError` 2013 and its text, with a test in `packages/mysql2/test/client.trails.test.ts`.
- [ ] A failed `connect` still gives 2002.
- [ ] "translates node-mysql2 connection codes to ConnectionFailed" in `packages/activerecord/test/cases/adapters/mysql2/mysql2-adapter.trails.test.ts` still passes.
