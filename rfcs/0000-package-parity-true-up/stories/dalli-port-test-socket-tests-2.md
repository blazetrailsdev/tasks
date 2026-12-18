---
title: "dalli: port 19 missing tests from test_socket.rb (part 2/2)"
status: ready
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 266
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 19 Ruby tests with no TS counterpart.

- `test_socket.rb → test-socket.test.ts (part 2/2)`
  - sets the idle time, interval and count it is given
  - leaves the kernel's idle time with keepalive_idle: false
  - sets no keepalive timing with keepalive: false
  - connects where the engine has none of the options
  - stops after a short read instead of reading again for :wait_readable
  - keeps reading after a full chunk
  - returns control to the parser after a bounded number of full chunks
  - keeps reading after a short read while data is still buffered in-process
  - returns an empty buffer when nothing is available
  - keeps reading after a short read while OpenSSL still has data buffered
  - stops after a short read once OpenSSL has nothing buffered
  - keeps reading after a short read on JRuby until the socket would block
  - includes OpenSSL::SSL::SSLError when dalli is required on its own
  - times out a stalled TLS handshake even when the TCP socket has no IO timeout
  - closes the TCP socket when the handshake fails
  - closes the TCP socket when the handshake times out
  - warns once when the context does not verify the certificate
  - warns when the context verifies the certificate but not the hostname
  - does not warn for a context that verifies the certificate and hostname

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
