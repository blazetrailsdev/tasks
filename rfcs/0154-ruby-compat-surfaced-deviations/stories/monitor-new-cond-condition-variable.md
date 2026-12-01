---
title: "MonitorMixin#new_cond: a ConditionVariable for ShareLock"
status: draft
updated: 2026-10-15
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActiveSupport::Concurrency::ShareLock`
(`vendor/rails/v8.0.2/activesupport/lib/active_support/concurrency/share_lock.rb`)
includes `MonitorMixin` and builds `@cv = new_cond` (`:51`). Its `wait_for`
(`:217-222`) calls `@cv.wait_while(&block)` and every unlock calls
`@cv.broadcast`. ruby-compat's `Monitor` / `synchronize`
(`packages/ruby-compat/src/monitor.ts`) has no `new_cond`, so `ShareLock`, and
with it `ActiveSupport::Dependencies::Interlock`, cannot be ported. That blocks
`debug-locks-reads-dependencies-interlock` (which reads
`Dependencies.interlock.raw_state`, `action_dispatch/middleware/debug_locks.rb:50`).

## Converged so far

Checked against trails `b93373ccb0` on 2026-12-01.

- `newCond` (`packages/ruby-compat/lib/monitor.ts:323`) returns a `MonitorConditionVariable` with `wait`, `waitWhile` and `broadcast`; `activesupport/lib/concurrency/share-lock.ts` uses it.

## Acceptance criteria

- `MonitorConditionVariable` ports `wait_until` (`vendor/ruby/v3.3.11/ext/monitor/lib/monitor.rb:122`) and `signal` (`:131`).
- Tests mirror Ruby's monitor condition-variable semantics for all five members.
