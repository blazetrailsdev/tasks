---
title: "dalli: add quiet/multi blocks and port integration/test_quiet.rb"
status: in-progress
updated: 2026-12-23
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps:
  [
    "dalli-exclude-wire-layer-from-parity",
    "dalli-client-append-prepend-gat-over-memjs",
    "dalli-client-set-multi-delete-multi-get-multi-cas",
  ]
deps-rfc: []
est-loc: 490
priority: null
pr: trails#11742
claim: "2026-12-23T03:04:44Z"
assignee: "dalli-client-get-with-metadata-partial"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Inside a `quiet` / `multi` block, send writes as quiet binary opcodes and return nil. Error replies are discarded at the end of the block, or before the next non-quiet request with `defer_drain`; an operation with no quiet form raises (`client.rb`, `quiet`).

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_operations.rb` (1)
  - raises for a bad amount inside a quiet block without discarding earlier quiet writes
- `integration/test_auto_created_keys.rb` (1)
  - creates counters that memcached names by their base64 key
- `integration/test_encoding.rb` (2)
  - stores raw UTF-16 values as their bytes
  - keeps earlier quiet writes when a later value is UTF-16
- `integration/test_quiet.rb` (24)
  - supports the use of set in a quiet block
  - keeps the other quiet writes when a set raises for
  - supports the use of add in a quiet block
  - supports the use of replace in a quiet block
  - supports the use of delete in a quiet block
  - supports the use of append in a quiet block
  - supports the use of prepend in a quiet block
  - supports the use of incr in a quiet block
  - supports the use of decr in a quiet block
  - supports the use of flush in a quiet block
  - does not corrupt the underlying response buffer when a memcached error occurs in a quiet block
  - raises an error if an invalid operation is used in a multi block
  - only sends the terminating noop to servers that received quiet requests
  - sends no noop when the block makes no requests
  - does not corrupt later reads when quiet deletes miss on several servers
  - gives another thread its own replies while a quiet block has replies pending
  - sends no noop at the end of the block when another thread already read its replies
  - reads the replies of quiet requests made after another thread read the earlier ones
  - returns exactly the requested keys from a get_multi in another thread
  - returns exactly the requested keys from a single-server get_multi in another thread
  - gives another thread its own replies while a quiet incr of a base64 key is pending
  - gives another fiber its own replies while a quiet block has replies pending
  - has protocol instances that respond to quiet?
  - has protocol instances that respond to multi?
- `benchmark_test.rb` (1)
  - runs benchmarks

Skipped today; port the body and unskip (`packages/dalli/test/`):

- `integration/test-cas.test.ts`: raises inside a quiet block without discarding earlier quiet writes

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `quiet`
- `client.rb`: `multi`
- `protocol/base.rb`: `quiet?`
- `protocol/base.rb`: `multi?`
- `protocol/base.rb`: `verify_allowed_quiet!`
- `protocol/base.rb`: `raise_unless_resend_safe!`
- `protocol/base.rb`: `lock!`
- `protocol/base.rb`: `unlock!`
- `ring.rb`: `lock`
- `protocol/base.rb`: `quiet_responses_pending?`
- `protocol/base.rb`: `drain_pending_quiet_responses`

trails#11688 scope-skipped the last two in `packages/dalli/parity.config.ts`, so `--missing` does not list them until their names leave that row.

`Ring#pipeline_consume_and_ignore_responses` belongs to `dalli-port-ring-pipeline-consume-and-ignore-responses`, which moves this story's end-of-block flush under that name.

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, apart from any difference the Context states, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] `quiet_responses_pending?` and `drain_pending_quiet_responses` are gone from the `protocol/base.rb` `scopedSkipGroups` row, and `docs/ruby-ts-conventions.md` is regenerated.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
