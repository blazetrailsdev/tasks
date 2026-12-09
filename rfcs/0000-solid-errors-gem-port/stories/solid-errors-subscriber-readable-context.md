---
title: "Port Subscriber#readable_context and the context tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-engine-dummy-app-and-subscriber-tests"]
deps-rfc: []
est-loc: 360
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §6. `vendor/solid_errors/v0.9.1/lib/solid_errors/subscriber.rb:50-68`.

- `:51-64` — `readable_context(context)`: dup the context. If
  `ActionController::Metal` is defined and `context[:controller]` is one, set
  `context[:controller]` to `"#{controller.class.name}##{controller.action_name}"`
  and, when `SolidErrors.record_params`, `context[:params] ||=
controller.request.filtered_parameters.except("controller", "action")`. If
  `ActiveJob::Base` is defined and `context[:job]` is one, set
  `context[:job]` to the class name, `context[:job_id] ||= job.job_id`,
  `context[:queue] ||= job.queue_name`, and, when
  `SolidErrors.record_arguments`, `context[:arguments] ||=
parameter_filter.filter(arguments: s(job.arguments))[:arguments]`.
- `:66-68` — `parameter_filter`, a new
  `ActiveSupport::ParameterFilter` over
  `Rails.application.config.filter_parameters`.

trails already puts both objects in the context:
`packages/actionpack/lib/action-controller/metal/instrumentation.ts:56` and
`packages/activejob/lib/execution.ts:66`.

Test: `vendor/solid_errors/v0.9.1/test/solid_errors/context_test.rb` (6): "an
error in a request records the controller action but not its params by
default", "an error in a job records the job but not its arguments by
default", "an error in a request records its filtered params when the app
opts in", "an error in a job records its filtered arguments, with records as
global ids, when the app opts in", "a record in the context is recorded as
its global id", "an unsaved record in the context is recorded by its class".

## Acceptance criteria

- [ ] `report` passes the context through `readableContext` before
      sanitizing, as `subscriber.rb:45` does.
- [ ] `context.dup` is a shallow copy: the caller's object is not mutated.
- [ ] The two `defined?` guards read the optional packages without importing
      them statically (`@blazetrails/activejob` is an optional peer, RFC §1);
      the PR body says how the class is reached for the `is_a?` check.
- [ ] The controller entry is `"ReportsController#create"`: `rbModName` of
      the controller's class, `#`, and the action's name. An action goes by
      its camelCase method name in trails; `create` is unchanged, and a test
      with a two-word action records what is stored.
- [ ] Each `||=` is Ruby's: a `params`, `job_id`, `queue` or `arguments` the
      caller already put in the context wins, and a stored `false` does not.
- [ ] `filtered_parameters.except("controller", "action")` drops exactly
      those two keys, and the result is `{"name" => "Ada", "password" =>
"[FILTERED]"}` for the third test.
- [ ] Job arguments are sanitized first, then filtered, so a record argument
      is its GlobalID string and a nested `password` is `"[FILTERED]"`.
- [ ] `test/solid-errors/context.test.ts` ports the 6 tests under their
      names, as an integration test against the dummy app. The context keys
      read back from the json column are the snake_case strings the test
      asserts (`"job_id"`): a context key is data, not an identifier, so it
      is not camelCased. If trails' `ExecutionContext` hands the subscriber a
      camelCase key where Rails has snake_case, that is recorded and filed,
      not papered over here.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/solid-errors/context.test.ts
pnpm parity:changed
```
