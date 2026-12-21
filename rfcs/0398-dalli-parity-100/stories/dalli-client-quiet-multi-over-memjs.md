---
title: "dalli: emulate quiet/multi blocks and port integration/test_quiet.rb"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs's binary operations, and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Emulate `quiet` / `multi` by queueing the block's writes and flushing them when the block exits. A write's error is raised at flush, as Ruby does.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `db4d4aa45b` (`vendor/dalli/v5.5.0/test/`):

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

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `db4d4aa45b`:

- `client.rb`: `quiet`
- `client.rb`: `multi`
- `protocol/base.rb`: `quiet?`
- `protocol/base.rb`: `multi?`
- `protocol/base.rb`: `verify_allowed_quiet!`
- `protocol/base.rb`: `raise_unless_resend_safe!`
- `protocol/base.rb`: `lock!`
- `protocol/base.rb`: `unlock!`
- `ring.rb`: `lock`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
