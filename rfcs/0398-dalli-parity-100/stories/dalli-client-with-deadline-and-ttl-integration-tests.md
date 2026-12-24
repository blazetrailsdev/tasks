---
title: "dalli: apply with_deadline to memjs operations and port ttl, deadline, idle and defer-drain tests"
status: done
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps:
  [
    "dalli-exclude-wire-layer-from-parity",
    "dalli-client-quiet-multi-over-memjs",
    "dalli-client-fetch-with-lock-add-emulation",
  ]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#11788
claim: "2026-12-24T03:44:57Z"
assignee: "dalli-client-with-deadline-and-ttl-integration-tests"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

`Client#withDeadline` landed in trails#11673, but nothing reads the deadline yet. Clamp each operation's wait to the time left and raise `DeadlineExceededError` when it runs out, without retrying or counting a server failure (`client.rb:480-509`). The deadline's storage is thread-wide until `thread-aref-is-fiber-local` (RFC 0348) lands; a test that needs per-fiber isolation stays `BLOCKED:` on it. `drain_deferred_responses` and the defer-drain tests build on the quiet story.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_defer_drain.rb` (11)
  - defers the drain for quiet writes and reconciles before the next read
  - coalesces many quiet mutations across separate quiet blocks
  - reconciles pending quiet writes before a non-quiet mutation that reads a response
  - does not corrupt the response stream when a quiet write errors
  - supports quiet deletes with deferred flushing
  - drains pending responses explicitly via drain_deferred_responses
  - clears the pending flag so the next read requires no implicit drain
  - is a no-op to drain_deferred_responses when nothing is pending
  - still drains at the end of the block when defer_drain is off
  - drains only the server a later request goes to
  - pipelines set_multi across servers without a per-key round-trip under defer_drain
- `integration/test_idle_connection.rb` (2)
  - reconnects before a request that is not safe to send twice
  - reconnects without counting a failure toward socket_max_failures
- `integration/test_ttl.rb` (11)
  - raises error with invalid client level expires_in
  - supports a TTL on set
  - generates an ArgumentError for ttl that does not support to_i
  - raises error with a client level expires_in that is not a whole number
  - raises ArgumentError from every operation that takes a TTL and stores nothing
  - raises inside a quiet block instead of silently doing nothing
  - raises from fetch_with_lock before calling the block
  - raises from fetch, cas and cas! before calling the block
  - accepts the largest relative and absolute TTLs, and a TTL given as a String of decimal digits
  - stores a TTL over 30 days as the Unix time it becomes
  - accepts a negative TTL, which expires the item
- `integration/test_with_deadline.rb` (8)
  - raises DeadlineExceededError without retrying or counting a failure
  - bounds get_multi across servers
  - bounds set_multi across servers
  - bounds a large request the server stops reading
  - bounds a connect that gets no answer to its version check
  - runs calls that finish in time as usual
  - raises before sending once the deadline has passed, keeping the connection
  - restores the socket's timeout after a request it cut short

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `drain_deferred_responses`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, apart from any difference the Context states, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
