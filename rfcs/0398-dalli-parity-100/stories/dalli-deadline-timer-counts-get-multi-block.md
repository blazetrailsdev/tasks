---
title: "dalli: a deadline limits the wait for get_multi replies, not the caller's block"
status: in-progress
updated: 2026-12-26
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11897
claim: "2026-12-26T19:18:31Z"
assignee: "dalli-deadline-timer-counts-get-multi-block"
blocked-by: null
closed-reason: null
---

## Context

Under `withDeadline`, a `getMulti` block that outlasts the deadline makes trails
close a healthy connection. A probe on trails#11862: a fake server answers the
hits and the noop at once; the block sleeps 200 ms under
`withDeadline(0.1)` with `socketMaxFailures: 1`. `getMulti` succeeds, and the
next `dc.get("x")` answers `NetworkError`
`127.0.0.1:38413 is down: EOFError end of file reached`. Without a deadline the
same run is clean.

`ConnectionManager#limitToDeadline`
(`packages/dalli/lib/protocol/connection-manager.ts`) starts one `setTimeout`
for the whole request and only `finishRequestBang` / `abortRequestBang` clear
it. Since trails#11862, `Base#pipelinedGet`
(`packages/dalli/lib/protocol/base.ts`) keeps the request in progress after the
noop's reply until the block has taken every reply (`drain`), so the timer also
counts the caller's block and calls `sock.error` on a socket with nothing left
to read.

Upstream limits only the wait for IO: `limit_to_deadline` sets the socket's
`timeout` (`vendor/dalli/v5.5.0/lib/dalli/protocol/connection_manager.rb:564`),
`fetch_responses` clamps each `IO.select`
(`vendor/dalli/v5.5.0/lib/dalli/pipelined_getter.rb`, `fetch_responses`), and
the caller's block runs outside the read
(`vendor/dalli/v5.5.0/lib/dalli/protocol/base.rb`, `pipeline_next_responses`).

`dalli-request-timeout-fires-while-server-sends` changes the same wait in
`ConnectionManager#write`. Read it first; the two may share a fix.

## Acceptance criteria

- [ ] The deadline limits the wait for a server's replies, not the time the
      `getMulti` block takes: once the noop's reply is read, no timer can close
      the connection.
- [ ] A test in `packages/dalli/test/protocol/base.trails.test.ts` runs a block
      that outlasts the deadline with `socketMaxFailures: 1`, then a `get` on
      the same connection that succeeds without a reconnect. It fails on the
      code of trails#11862.
- [ ] A deadline that passes while replies are still to come raises
      `DeadlineExceededError`, as before.
