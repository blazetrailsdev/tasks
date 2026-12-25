---
title: "dalli: port protocol/test_value_compressor.rb and test_compressor.rb"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#11848
claim: "2026-12-25T10:44:35Z"
assignee: "dalli-port-value-compressor-tests"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `test_compressor.rb` (1)
  - round-trips values while signals interrupt zlib
- `protocol/test_value_compressor.rb` (37)
  - defaults to true
  - is true
  - is false
  - defaults to Dalli::Compressor
  - uses the explicit option
  - defaults to 4 KB
  - uses the explicit option
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - compresses the argument
  - compresses the argument
  - does not compress the argument
  - does not compress the argument
  - compresses the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - does not compress the argument
  - compresses the argument
  - compresses the argument
  - does not compress the argument
  - does not compress the argument
  - compresses the argument
  - does not compress the argument
  - does not compress a value above the compression_min_size
  - does not compress even when compress is explicitly true
  - still compresses when raw is false
  - should return the value without decompressing
  - should decompress the value
  - translates that into a UnmarshalError

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
