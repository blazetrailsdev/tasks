---
title: "dalli: port encoding and compressor integration tests"
status: in-progress
updated: 2026-12-22
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11701
claim: "2026-12-22T06:10:51Z"
assignee: "dalli-client-append-prepend-gat-over-memjs"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_compressor.rb` (3)
  - default to Dalli::Compressor
  - refuses to decompress a value past decompressed_max_bytes
  - support a custom compressor
- `integration/test_encoding.rb` (5)
  - supports Unicode values
  - supports Unicode keys
  - supports keys with an embedded NUL byte, distinct from a similar key without one
  - supports keys with a non-NUL control byte (e.g. ESC), distinct from a similar key without one
  - returns binary and Unicode keys with the caller's encoding

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
