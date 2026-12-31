---
title: "The parallelize skip reason names its port"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#12111
claim: "2026-12-31T10:59:50Z"
assignee: "assertion-messages-await-an-async-inspect"
blocked-by: null
closed-reason: null
---

## Context

`parity/conventions.ts:874-894` skips `parallelize`, `parallelize_setup` and
`parallelize_teardown` of Rails'
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/test_case.rb:113, 155, 172`.
The reason says Vitest "owns worker parallelism, so none of these has a port to point
at". Since trails#12089 that is out of date for `parallelize`: a public `parallelize`
in `packages/trailties/lib/test-unit/parallelize.ts` is called from an app's
`test/global-setup.ts`, where Rails' generated `test_helper.rb` calls
`parallelize(workers: :number_of_processors)`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/test/test_helper.rb.tt:9`).
It applies the threshold, `PARALLEL_WORKERS` and one database per worker.

The skip itself stays, because the port is a function and not a `TestCase` class
method. `parallelize_setup` and `parallelize_teardown` still have no port, so an app
has no per-worker hook: `examples/devise-gallery/config/environments/test.ts` reads
`VITEST_POOL_ID` where a Rails app would use `parallelize_setup`.

## Acceptance criteria

- The skip reason names `packages/trailties/lib/test-unit/parallelize.ts` as the counterpart of `parallelize`, and says that `parallelize_setup` / `parallelize_teardown` have none.
- `docs/ruby-ts-conventions.md` is regenerated with `pnpm parity:api:conventions`.
