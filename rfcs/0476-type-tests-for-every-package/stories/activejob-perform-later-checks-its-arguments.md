---
title: "performLater and performNow check their arguments against perform"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages: ["activejob"]
deps: ["guard-every-package-has-a-type-test"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12066
claim: "2026-12-30T14:15:27Z"
assignee: "activejob-perform-later-checks-its-arguments"
blocked-by: null
closed-reason: null
---

## Context

`GuestsCleanupJob.performLater(…)` takes `...args: unknown[]` (`packages/activejob/lib/enqueuing.ts`, `ClassMethods.performLater`), so a call that does not match the job's `perform` compiles and fails when the job runs: Ruby raises ArgumentError in the worker. `performNow` answers `unknown` rather than what `perform` does (`packages/activejob/lib/execution.ts`, `ClassMethods.performNow`), as does `ConfiguredJob#perform_now` (`packages/activejob/lib/configured-job.ts`). Upstream: `vendor/rails/v8.1.4.1/activejob/lib/active_job/enqueuing.rb` and `execution.rb`.

## Acceptance criteria

- `performLater` and `performNow` take the parameters of the subclass's `perform`, or an instance of the job, and a trailing block for `performLater`.
- `performNow` answers what `perform` does.
- `packages/activejob/dx-tests/readme.test-d.ts` holds both, with a `@ts-expect-error` for a wrong argument.
