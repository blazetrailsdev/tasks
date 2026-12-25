---
title: "dalli: port protocol/test_value_marshaller.rb and protocol/test_base.rb"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 470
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

- `protocol/test_base.rb` (9)
  - returns false when client is not in raw mode
  - returns true when client is in raw mode
  - returns true when the connection succeeds on the first attempt
  - retries once on a transient (retryable) network error and returns true if it then succeeds
  - returns false once a retryable failure is followed by a terminal network error
  - returns false immediately on a terminal network error, without retrying
  - starts pipelined_get_interleaved with an empty buffer
  - parses held replies between chunks when the socket has nothing more
  - is cleared when the connection closes
- `protocol/test_value_marshaller.rb` (27)
  - sets value_max_bytes to 1MB by default
  - sets value_max_bytes to the user specified value
  - converts it to an Integer
  - enforces the limit when storing
  - return the expected value and flags
  - return the expected value and flags
  - returns the value uncompressed
  - return the expected value and flags
  - raises an error with the expected message
  - return the expected value and flags
  - return the expected value and flags
  - raises an error with the expected message
  - returns the value uncompressed
  - return the expected value and flags
  - raises an error with the expected message
  - return the expected value and flags
  - raises an error with the expected message
  - return the expected value and flags
  - uses the measured worst-case memcached item overhead
  - accepts the largest value whose item fits
  - rejects a value one byte larger
  - counts a longer key against the limit
  - converts a String value_max_bytes in StringMarshaller
  - retrieves the value when the flags indicate the value is both compressed and serialized
  - retrieves the value when the flags indicate the value is just compressed
  - retrieves the value when the flags indicate the value is just serialized
  - retrieves the value when the flags indicate the value is neither compressed nor serialized

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
