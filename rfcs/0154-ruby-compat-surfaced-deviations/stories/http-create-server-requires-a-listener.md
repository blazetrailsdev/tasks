---
title: "getHttpAsync().createServer() requires a request listener that Node makes optional"
status: in-progress
updated: 2026-12-09
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11313
claim: "2026-12-09T22:40:52Z"
assignee: "bcrypt-calibrate-equal-costs-under-load"
blocked-by: null
closed-reason: null
---

## Context

Found in trailmap#236. `(await getHttpAsync()).createServer()` with no argument fails to typecheck (TS2554, "Expected 1 arguments"). Node's `http.createServer([options][, requestListener])` accepts no arguments, as Ruby's `TCPServer`/WEBrick setup needs no handler up front. trailmap passes a dummy `(_req, res) => res.end()`.

## Acceptance criteria

- The `createServer` declaration in ruby-compat's async http adapter (`getHttpAsync`) makes the listener optional.
- A type test shows `createServer()` compiles.
