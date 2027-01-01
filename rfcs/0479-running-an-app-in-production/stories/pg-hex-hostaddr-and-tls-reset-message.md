---
title: "pg: a hex hostaddr is tried, and a reset inside TLS reads as in libpq"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12184
claim: "2027-01-01T20:51:39Z"
assignee: "pg-hex-hostaddr-and-tls-reset-message"
blocked-by: null
closed-reason: null
---

## Context

Two places where a failed `PG.connect` still differs from the `pg` gem on libpq 18.0.6. Both were measured against the gem during the review of trails#12172. libpq is not vendored, so the gem's output is the reference; the message reaches the caller through `polling_loop` (`vendor/pg/v1.6.3/lib/pg/connection.rb:748-752`).

1. **Hex IPv4 `hostaddr`.** `_connect` in `packages/pg/lib/engine/node-pg.ts:341` (`isParsed`) accepts only digits and dots, or a value with a colon. `hostaddr: "0x7f.1"` raises `could not parse network address "0x7f.1": Name or service not known`. The gem connects to 127.0.0.1. `127.1`, `2130706433`, `::1`, `1.2.3.4.5`, `nothost` and `localhost` already match the gem.
2. **Reset inside an established TLS session.** When the server resets after the TLS handshake, in reply to the startup packet, the gem prints `server closed the connection unexpectedly` and its two hint lines twice. `_connectFailureReason` (`packages/pg/lib/engine/node-pg.ts:303`, `closed`) prints them once. A reset without TLS prints them once in both.

## Acceptance criteria

- [ ] A hex `hostaddr` that the gem accepts is tried, and the addresses listed above keep their current results.
- [ ] After a reset inside an established TLS session, the `PG::ConnectionBad` message equals the gem's.
- [ ] A test in `packages/pg/test/connection-failure.trails.test.ts` for each one fails on the current code.
