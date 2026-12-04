---
title: "Un-skip the errors example in strategies/base.test.ts"
status: in-progress
updated: 2026-12-04
rfc: "0220-warden-gem-port"
cluster: warden-specs
packages:
  - warden
deps:
  - port-warden-proxy
  - port-warden-manager
  - port-warden-errors
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11105
claim: "2026-12-04T17:56:42Z"
assignee: "port-warden-proxy"
blocked-by: null
closed-reason: null
---

## Context

`packages/warden/test/strategies/base.test.ts` keeps "should provide access to the errors"
(`vendor/warden/v1.2.9/spec/warden/strategies/base_spec.rb:81-90`) as an `it.skip` marked
`// BLOCKED: port-warden-manager`. Its body is already ported; it builds
`Warden::Proxy.new(env, Warden::Manager.new({}))` and reads `errors.on(:foo)`
(`lib/warden/proxy.rb`, `lib/warden/errors.rb`), none of which are ported yet.
Once they land, the `Warden["Proxy"]` / `Warden["Manager"]` casts become typed reads off the namespace.

## Acceptance criteria

- The example runs un-skipped, with the BLOCKED marker and the namespace casts removed.
- `parity:test` matches all 32 examples in `base_spec.rb`.
