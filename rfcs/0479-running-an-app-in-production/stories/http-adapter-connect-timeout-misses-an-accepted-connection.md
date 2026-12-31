---
title: "A connect timeout is reported for a connection that was accepted while the event loop was blocked"
status: in-progress
updated: 2026-12-31
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12116
claim: "2026-12-31T13:29:58Z"
assignee: "at-exit-runs-on-every-default-handler-signal"
blocked-by: null
closed-reason: null
---

## Context

`_nodeConnectSocket` (`packages/ruby-compat/lib/http-adapter.ts:446-454`) arms one timer for `timeout` and destroys the socket when it
fires. When the event loop is blocked past the timeout, that timer runs before libuv polls the socket, so a connection the server has
accepted is reported as `ETIMEDOUT`. Measured on Node 26.13.0 against a local server, with the loop blocked for 100ms and a 50ms
timeout: 10 of 20 connects timed out.

Ruby waits on the descriptor itself: `Addrinfo#connect_internal` calls `sock.connect_nonblock`, and on `IO::WaitWritable` raises
`Errno::ETIMEDOUT` only where `sock.wait_writable(timeout)` answers nil (`vendor/ruby/v3.3.11/ext/socket/lib/socket.rb:47-73`), and
that answers the socket when it is writable by the time it is asked.

trails#11962 fixed the same race for reads and writes: `_nodeWait` in the same file and `_expireAfter` (`packages/ruby-compat/lib/socket.ts`)
take one more timer turn, in which the sockets are polled, before they report a timeout.

## Acceptance criteria

- A connection that was accepted while the event loop was blocked past `timeout` resolves with the socket.
- A connect that is still pending raises the same `Errno::ETIMEDOUT` with the same message as today.
- A regression test beside "sees a response that arrived while the event loop was blocked past the read timeout"
  (`packages/ruby-compat/test/http-adapter.test.ts`) fails before the change.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran as the text describes: 10 of 20 accepted connections were reported as `ETIMEDOUT`.
