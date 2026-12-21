---
title: "dalli: port encoding and compressor integration tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_encoding.rb` (10)
  - supports Unicode values
  - supports Unicode keys
  - supports keys with an embedded NUL byte, distinct from a similar key without one
  - supports keys with a non-NUL control byte (e.g. ESC), distinct from a similar key without one
  - returns binary and Unicode keys with the caller's encoding
  - stores raw UTF-16 values as their bytes
  - keeps earlier quiet writes when a later value is UTF-16
  - appends and prepends UTF-16 values as their bytes
  - writes binary values with a non-ASCII routing token
  - set_multi stores UTF-8, binary and UTF-16 values together
- `integration/test_compressor.rb` (3)
  - default to Dalli::Compressor
  - refuses to decompress a value past decompressed_max_bytes
  - support a custom compressor

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
