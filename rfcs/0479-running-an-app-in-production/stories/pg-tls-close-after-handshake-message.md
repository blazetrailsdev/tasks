---
title: "pg: report a TLS session closed by the server as libpq does"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12210
claim: "2027-01-02T10:51:40Z"
assignee: "pg-parameter-statuses-survive-a-passed-over-host"
blocked-by: null
closed-reason: null
---

## Context

`_connectFailureReason` in `packages/pg/lib/engine/node-pg.ts` prints one text, `server closed the connection unexpectedly`, when a server closes an established TLS session without a reset. The gem tells two cases apart. Measured with pg 1.7.0 / libpq 18.0.6 against a fake server; `PG::ConnectionBad` is raised from `vendor/pg/v1.6.3/lib/pg/connection.rb` with libpq's message:

- TCP closed without a TLS `close_notify`: `SSL error: unexpected eof while reading`
- closed with a TLS `close_notify`: `SSL connection has been closed unexpectedly`

Both apply after the handshake, and during the query that `target_session_attrs` sends. node-pg reports `Connection terminated unexpectedly` for both, so the port has to read the difference from the `TLSSocket` if Node exposes it. A reset already matches the gem.

## Acceptance criteria

- [ ] Each case raises with the gem's message after the handshake and during the `target_session_attrs` query.
- [ ] A test for each in `packages/pg/test/connection-failure.trails.test.ts`, failing on the current code.
- [ ] If Node cannot tell the two apart, the story records the `TLSSocket` events checked, and the case that can be told apart is still converged.
