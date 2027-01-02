---
title: "connect-timeout-message-carries-etimedout-errno"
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

A connect that times out raises `Mysql2::Error::ConnectionError` 2002, as it should, but its message ends in `(0)`. npm mysql2's `_handleTimeoutError` (`lib/base/connection.js`) sets `errorno: "ETIMEDOUT"` and `code: "ETIMEDOUT"`, and no `errno`, so `raiseMysql2Error` (`packages/mysql2/lib/client.ts`) formats the `%d` of `client_errors[]` with its fallback, 0.

Connector/C v3.4.5 sets `errno = ETIMEDOUT` (`plugins/pvio/pvio_socket.c:536`) and passes `socket_errno` to `ER(CR_CONN_HOST_ERROR)` (`:986-991`), so the message ends in `(110)` on Linux. The gem passes `mysql_error` through (`vendor/mysql2/0.5.6/ext/mysql2/client.c:263-277`). Found in review of trails#12189 from reading both sources.

## Acceptance criteria

- [ ] A timed-out connect's message ends in the platform's `ETIMEDOUT` number (110 on Linux), with a test in `packages/mysql2/test/client.trails.test.ts` whose error has the shape npm mysql2 builds.
