---
title: "The example apps call parallelize in their global setup"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12089
claim: "2026-12-31T01:00:52Z"
assignee: "example-apps-call-parallelize-in-global-setup"
blocked-by: null
closed-reason: null
---

## Context

Rails' generated `test_helper.rb` calls `parallelize(workers: :number_of_processors)`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/test/test_helper.rb.tt:9`).
trails#12089 moved that call into the generated `test/global-setup.ts`
(`packages/trailties/lib/generators/trails/app/templates/test/global-setup.ts.tt`) and
out of the `bin/trails test` reporter.

The example apps were generated earlier. Their `test/global-setup.ts` does not call
`parallelize`, and their Vitest config sets `fileParallelism: false`
(`examples/chat/vitest.config.ts:22`, `examples/chatter/vite.config.ts:14`,
`examples/devise-gallery/vite.config.ts:8`,
`examples/electron-writebook/vitest.config.ts:16`,
`examples/twitter-clone/vite.config.ts:13`). They run serially, and
`PARALLEL_WORKERS` does nothing in them.

Converged shape: each example's `test/global-setup.ts` calls `parallelize(project)`
after `maintain-test-schema` and `shutdown()` in `teardown`, as the template does, and
`fileParallelism: false` is gone.

## Acceptance criteria

- The five example apps call `parallelize` and `shutdown` as the template does, and no longer set `fileParallelism: false`.
- Each example's suite passes with `PARALLEL_WORKERS=2`, each worker on its own test database.
