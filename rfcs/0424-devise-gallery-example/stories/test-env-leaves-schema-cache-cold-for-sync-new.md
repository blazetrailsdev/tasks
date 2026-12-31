---
title: "test-env-leaves-schema-cache-cold-for-sync-new"
status: in-progress
updated: 2026-12-31
rfc: "0424-devise-gallery-example"
cluster: null
packages:
  - "trailties"
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12109
claim: "2026-12-31T04:30:29Z"
assignee: "devise-group-helpers-untyped"
blocked-by: null
closed-reason: null
---

## Context

trailties skips the boot-time schema-cache warm in the test environment
(`packages/trailties/lib/trailties/active-record.ts`, the `toPrepare` that
returns on `Trails.env.isTest()`), mirroring `railtie.rb:162-163`. Rails
still loads the schema lazily on first touch; trails cannot from a
synchronous `new` (packages/activerecord/CLAUDE.md, "Schema reflection peeks
at a warm cache"). So in an application's test suite, a synchronous
`new Model(...)` on a model nothing has queried yet builds a record with no
attribute methods.

Devise hits this in every integration test of a fresh app: `build_resource`
(`registrations#new`, `sessions#new`) calls `resource_class.new_with_session`
synchronously, and the view then raises `undefined method 'email' for an
instance of User`. `examples/twitter-clone/test/test-helper.ts` works around
it by calling `pool.schemaReflection.loadAllBang(pool)` for every pool after
booting.

## Acceptance criteria

- A generated app's integration test that renders a form for an unqueried
  model passes without app-side warming code: e.g. `trailties/test-help`
  (or `maintain-test-schema`, after it loads the schema) warms the pools, as
  the non-test environments do at boot.
- The warm in `examples/twitter-clone/test/test-helper.ts` is removed.
