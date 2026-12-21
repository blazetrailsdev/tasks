---
title: "dalli: port client-options, strict-warnings and gem-compatibility tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 400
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

- `test_client_options.rb` (10)
  - not warn about valid options
  - does not mutate the hash passed in
  - accepts a frozen options hash
  - is not affected by later changes to the hash passed in
  - default to localhost:11211
  - accept comma separated string
  - accept array of servers
  - raises error when servers is a Hash
  - accepts Integers in range, and false for keepalive_idle
  - rejects : when the client is created
- `test_strict_warnings.rb` (16)
  - ignores an interpreter warning originating in a gem
  - raises for an interpreter warning originating in lib/
  - raises for an interpreter warning originating in test/
  - raises for a Kernel#warn call from Dalli code
  - skips RubyGems Kernel#warn shim frames
  - skips interpreter-internal frames
  - skips frames from the hook itself
  - does not skip ordinary caller frames
  - attributes through a shim frame to the real caller
  - passes through intentional deprecation warnings
  - recognizes a relative path under test/ as ours
  - recognizes a relative path under lib/ as ours
  - recognizes an absolute path under lib/ as ours
  - does not claim a relative path outside the repository
  - does not claim a gem path
  - does not treat a path merely containing the repo name as ours
- `test_digest_class.rb` (1)
  - raises error with invalid digest_class
- `test_gem_compatibility.rb` (1)
  - can perform basic operations after gem is required
- `benchmark_test.rb` (1)
  - runs benchmarks

## Acceptance criteria

- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
