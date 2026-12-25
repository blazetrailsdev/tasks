---
title: "dalli: port protocol/test_value_serializer.rb"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11862
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `protocol/test_value_serializer.rb` (32)
  - logs a warning when using default Marshal serializer
  - only logs the warning once per process
  - does not log warning when custom serializer is specified
  - does not log warning when silence_marshal_warning is true
  - defaults to Marshal
  - uses the explicit option
  - serializes the value
  - serializes the value
  - serializes the value
  - returns the string without serialization
  - raises MarshalError
  - raises MarshalError
  - raises MarshalError
  - reraises the Timeout::Error
  - translates that into a MarshalError
  - translates that into a MarshalError
  - should return the value without deserializing
  - should deserialize the value
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - raises UnmarshalError on uninitialized constant
  - properly deserializes the serialized value
  - raises UnmarshalError for non-serialized data
  - is disabled by default
  - bypasses the serializer for UTF-8 strings when enabled
  - bypasses the serializer for binary strings when enabled
  - per-request true overrides client-level false
  - per-request false overrides client-level true

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
