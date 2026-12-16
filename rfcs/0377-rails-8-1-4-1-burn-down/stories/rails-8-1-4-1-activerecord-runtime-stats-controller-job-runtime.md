---
title: "rails-8-1-4-1-activerecord-runtime-stats-controller-job-runtime"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activerecord-connection-pool
deps-rfc: []
est-loc: null
priority: null
pr: trails#11503
claim: "2026-12-16T16:24:49Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 reads query stats through `ActiveRecord::RuntimeRegistry.stats` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/runtime_registry.rb:10-62`, a `Stats` object).
`railties/controller_runtime.rb:42-67` (`cleanup_view_runtime`, `append_info_to_payload`) and `railties/job_runtime.rb:8-20` (`instrument`, now public) use it.
trails' `packages/activerecord/lib/runtime-registry.ts` has no `stats`; porting it belongs to `rails-8-1-4-1-activerecord-connection-pool` (which owns `runtime_registry.rb`).
The migrations-and-schema burn-down left the three ledger rows for `trailties/controller-runtime.ts` and `trailties/job-runtime.ts` open for that reason.

## Acceptance criteria

- [ ] `cleanupViewRuntime`, `appendInfoToPayload` and `JobRuntime#instrument` converge on the 8.1 bodies through `RuntimeRegistry.stats()`.
- [ ] `body-pins.ts --pin railties/controller_runtime.rb --package activerecord` and `--pin railties/job_runtime.rb` clear their rows.
