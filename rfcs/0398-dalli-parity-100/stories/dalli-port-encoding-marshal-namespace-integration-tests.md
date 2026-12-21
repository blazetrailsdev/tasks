---
title: "dalli: port encoding, marshal, compressor and namespace integration tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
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

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `db4d4aa45b` (`vendor/dalli/v5.5.0/test/`):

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
- `integration/test_marshal.rb` (5)
  - does not allow values over the 1MB limit
  - raises ValueOverMaxSize for a value that fits only without the key and item header
  - stores the largest value that the item size limit allows
  - allow large values under the limit to be set
  - errors appropriately when the value cannot be marshalled
- `integration/test_compressor.rb` (3)
  - default to Dalli::Compressor
  - refuses to decompress a value past decompressed_max_bytes
  - support a custom compressor
- `integration/test_namespace_and_key.rb` (11)
  - handles namespaced keys
  - handles a nil namespace
  - truncates cache keys that are too long
  - handles namespaced keys in get_multi
  - handles special Regexp characters in namespace with get_multi
  - allows whitespace characters in keys
  - does not allow blanks for keys
  - allow the namespace to be a symbol
  - returns binary keys that aren't valid UTF-8 under the caller's keys
  - returns keys too long to send as is under the caller's keys
  - returns one entry for a key given more than once

## Acceptance criteria

- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
