---
title: "dalli: port key-regularizer, ring, deadline and instrumentation unit tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 430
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

- `protocol/test_key_regularizer.rb` (18)
  - flags exactly the ASCII bytes that are control characters or whitespace
  - returns false for simple ASCII keys
  - returns false for ASCII keys with special characters
  - returns true for keys with spaces
  - returns true for keys with tabs
  - returns true for keys with newlines
  - returns true for non-ASCII keys (Unicode)
  - returns true for emoji keys
  - handles empty keys
  - returns true for keys with embedded NUL bytes
  - returns true for keys with a non-NUL control byte (e.g. ESC)
  - returns true for keys containing DEL (0x7F)
  - returns true for every C0 control byte and DEL
  - encode then decode returns original key with whitespace
  - encode then decode returns original Unicode key
  - encode then decode returns original mixed content key
  - encode then decode returns original key with an embedded NUL byte
  - encode then decode returns original key with a non-NUL control byte
- `test_ring.rb` (3)
  - return the server when it's alive
  - return an alive server when at least one is alive
  - detect when a dead server is up again
- `test_deadline.rb` (6)
  - yields the client, returns the block's value and clears the deadline afterwards
  - sets no deadline for Float::INFINITY, keeping an outer one
  - clears the deadline when the block raises
  - keeps the earlier deadline when nested
  - leaves an outer deadline alone when given an invalid one
  - applies only to the calling thread or fiber and to other clients not at all
- `test_instrumentation.rb` (5)
  - uses socket path for server.address on Unix sockets and omits server.port
  - includes multiple keys for set_multi with :include
  - includes keys for delete_multi with :include
  - includes server.address and server.port
  - includes server.address and server.port

## Acceptance criteria

- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
