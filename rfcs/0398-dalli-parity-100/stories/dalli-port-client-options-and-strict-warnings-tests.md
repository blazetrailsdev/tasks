---
title: "dalli: port client-options and strict-warnings tests"
status: done
updated: 2026-12-22
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#11714
claim: "2026-12-22T16:24:30Z"
assignee: "dalli-client-set-multi-delete-multi-get-multi-cas"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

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

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
