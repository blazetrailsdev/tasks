---
title: "dalli: fail a request within socket_timeout while the server keeps sending"
status: in-progress
updated: 2026-12-26
rfc: "0398-dalli-parity-100"
cluster: null
packages: ["dalli"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11873
claim: "2026-12-26T01:44:42Z"
assignee: "dalli-release-vivify-race-on-set-and-delete"
blocked-by: null
closed-reason: null
---

## Context

A request to a server that keeps sending bytes it was not asked for never
fails. memjs checks its request deadlines in a `socket.setTimeout` callback
(`timeoutHandler` in memjs's `lib/memjs/server.js`), which fires only when the
socket is idle, and it drops a reply whose opaque it does not know. Each chunk
restarts the idle timer.

Reproduced on trails#11803: a fake server that answers the version check, then
writes 24 bytes every 10 ms, either `"x"` bytes or a well-formed reply with an
unknown opaque. `dc.get("a")` with `socketTimeout: 0.3` was still pending after
4 seconds.

Upstream fails with `Dalli::DalliError` once `socket_timeout` has passed:
`fails after socket_timeout without sending, as a blocking write does`
(`vendor/dalli/v5.5.0/test/integration/test_large_multi_get.rb`). Both runs of
that test are skipped in
`packages/dalli/test/integration/test-large-multi-get.test.ts` under
`BLOCKED: dalli-request-timeout-fires-while-server-sends`.

`ConnectionManager#write` (`packages/dalli/lib/protocol/connection-manager.ts`)
can time the wait itself, restarting only when a reply to one of its own
requests arrives, and fail the socket as `limitToDeadline` does.

## Acceptance criteria

- [ ] A request fails with a `DalliError` within `socketTimeout` of its last
      reply, whatever else the server sends.
- [ ] `keeps a server that answers get_multi slowly` still passes.
- [ ] Both runs of the skipped test are ported and running.
