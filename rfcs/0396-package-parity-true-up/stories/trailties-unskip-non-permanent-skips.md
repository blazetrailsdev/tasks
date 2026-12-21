---
title: "trailties: un-skip 20 non-permanent skipped tests"
status: blocked
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: trailties-tests
packages:
  - "trailties"
deps:
  - pending-migration-error-run-pending-migrations-action
  - rack-etag-digests-to-ary-response-bodies
  - location-to-s-renders-ruby-frame-format
  - base-extends-is-attribute-methods-generated
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11599
claim: "2026-12-19T21:40:59Z"
assignee: "trailties-parity-ratchet-gate"
blocked-by: "engine scaffold skips wait on mountable-engine-scaffold-typechecks-and-runs; other skips are BLOCKED on their own open stories"
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package trailties` on `3d2c9df2a7`).

- `application/configuration_test.rb → packages/trailties/test/application/configuration.test.ts:`
  - L528: renders an exception on pending migration
  - L531: renders an exception on pending migration for multiple DBs
- `application/test_runner_test.rb → packages/trailties/test/application/test-runner.test.ts:`
  - L301: test.skip(name, () => {});
- `commands/middleware_test.rb → packages/trailties/test/commands/middleware.test.ts:`
  - L53: default middleware stack
  - L88: default middleware stack when requests are local
  - L125: api middleware stack
  - L374: Trails.cache does respond to middleware
  - L395: conditional get + etag middlewares handle http caching based on body
- `application/rake_test.rb → packages/trailties/test/application/rake.test.ts:`
  - L77: task backtrace is silenced
- `generators/scaffold_controller_generator_test.rb → packages/trailties/test/generators/scaffold-controller-generator.test.ts:`
  - L331: controller tests pass by default inside mountable engine
  - L333: controller tests pass by default inside full engine
- `application/initializers/frameworks_test.rb → packages/trailties/test/application/initializers/frameworks.test.ts:`
  - L433: define attribute methods when schema cache is present and check_schema_cache_dump_version is false
  - L480: active record establish_connection uses DATABASE_URL even if Trails.env is set
- `generators/scaffold_generator_test.rb → packages/trailties/test/generators/scaffold-generator.test.ts:`
  - L610: scaffold tests pass by default inside mountable engine
  - L611: scaffold tests pass by default inside namespaced mountable engine
  - L612: scaffold tests pass by default inside full engine
  - L613: scaffold tests pass by default inside api mountable engine
  - L614: scaffold tests pass by default inside api full engine
  - L615: scaffold on invoke inside mountable engine
  - L616: scaffold on revoke inside mountable engine

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package trailties` shows no non-permanent skips in these files.
