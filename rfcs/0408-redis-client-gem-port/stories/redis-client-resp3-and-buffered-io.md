---
title: "redis-client: port the RESP3 codec and BufferedIO"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-connection
packages: [redis-client]
deps: [redis-client-errors-middlewares-circuit-breaker-and-pid-cache]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

The wire codec, `lib/redis_client/ruby_connection/resp3.rb` (267 lines), and the buffered socket reader under it, `buffered_io.rb` (293 lines). Neither needs a server to test. `BufferedIO` uses `read_nonblock` / `write_nonblock` with `wait_readable` / `wait_writable`, which `BasicSocket` in `packages/ruby-compat/lib/socket.ts` has.

## Acceptance criteria

- [ ] Both files are ported, including `ProtocolError` on an unexpected end of stream and the deadline arguments added in 0.32.0.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
- [ ] The 31 tests of `resp3_test.rb` and 1 of `buffered_io_test.rb` are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
- [ ] Strings are binary-safe: a reply that is not valid UTF-8 round-trips byte for byte.

## Notes

This is the hot path that replaces ioredis' parser. A reply already in the buffer must parse without awaiting once per element.
