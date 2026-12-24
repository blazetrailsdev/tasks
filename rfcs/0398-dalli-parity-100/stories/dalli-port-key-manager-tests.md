---
title: "dalli: port test_key_manager.rb"
status: done
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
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

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `test_key_manager.rb` (42)
  - uses Digest::MD5 as a default
  - uses the specified argument
  - raises an argument error
  - the namespace is nil
  - the namespace is the string
  - the namespace is the stringified symbol
  - the namespace is the proc
  - the evaluated namespace is the stringified symbol
  - evaluates the namespace proc every time we need it
  - uses colon as default separator
  - uses the specified separator
  - correctly strips the namespace with custom separator
  - uses the custom separator in namespace_regexp
  - uses the custom separator with dynamic namespace
  - accepts valid separators
  - rejects alphanumeric separators
  - rejects whitespace separators
  - rejects multi-character separators
  - rejects empty string separator
  - raises an error
  - raises an error
  - returns the key
  - returns the key
  - returns the truncated key
  - returns the truncated key
  - raises an error
  - raises an error
  - returns the key
  - returns the key
  - returns the truncated key
  - returns the truncated key
  - leaves keys that fit on the wire unchanged
  - truncates keys that are short enough in characters but too long once base64-encoded
  - raises rather than looping or returning an over-long key for a digest that is too long
  - gives different keys different truncated forms
  - returns the argument
  - returns the argument with the namespace prepended
  - returns the argument
  - returns the argument
  - strips the namespace
  - returns the argument
  - returns the argument

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
