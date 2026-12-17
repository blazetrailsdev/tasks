---
title: "rails-8-1-4-1-activejob-continuation"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 added `ActiveJob::Continuation` (`vendor/rails/v8.1.4.1/activejob/lib/active_job/continuation.rb`,
`continuation/step.rb`, `continuation/validation.rb`, `continuation/test_helper.rb`, `continuable.rb`).
rails-8-1-4-1-activejob converged the ledger rows (trails `packages/activejob/lib/log-subscriber.ts` already
has the `interrupt` / `resume` / `step_skipped` / `step_started` / `step` subscribers, `log_subscriber.rb:141-197`,
and `Instrumentation#instrument` is public with the payload block arg, `instrumentation.rb:29-39`), but did not
port the continuation module itself: the burn-down PR was already past its LOC budget.

Unported tests:

- `vendor/rails/v8.1.4.1/activejob/test/cases/continuation_test.rb` (all 30 `ActiveJob::TestContinuation` tests).
- `vendor/rails/v8.1.4.1/activejob/test/integration/queuing_test.rb` "should interrupt jobs".

`activejob-continuation-v8-1` (RFC 0294) depends on this for solid_queue's continuation support.

## Acceptance criteria

- `continuation.rb`, `continuation/*.rb` and `continuable.rb` ported at their Rails paths and names; `Base` includes `Continuable` as `base.rb` does.
- `packages/activejob/test/continuation.test.ts` ports every test in `continuation_test.rb` with Rails names.
- The integration "should interrupt jobs" test is ported or recorded as not ported with its reason.
