---
title: "accessor-arms-activesupport-adds-to-rails"
status: draft
updated: 2026-12-27
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Uncovered by `compare-a-set-accessor-with-its-ruby-writer`, which pairs a Ruby `x=` with its `set x` accessor and the two halves of a get/set pair apart. Before it these bodies were in no arms row. List them with `pnpm parity:api:arms:report`. Line numbers are from that PR.

- `Deprecation::Behavior#behavior=` and `#disallowed_behavior=`: `packages/activesupport/lib/deprecation/behaviors.ts:90` and `:103` against `vendor/rails/v8.1.4.1/activesupport/lib/active_support/deprecation/behaviors.rb:111` and `:119`. Rails is `DEFAULT_BEHAVIORS[b] || arity_coerce(b)`; the port guards the lookup with a ternary, since `b` is caller-supplied.
- `LoggerThreadSafeLevel#local_level=`: `packages/activesupport/lib/logger-thread-safe-level.ts:22` against `vendor/rails/v8.1.4.1/activesupport/lib/active_support/logger_thread_safe_level.rb:19`. Rails calls `Logger::Severity.const_get`, which raises `NameError` itself; the port reads the table and raises by hand.

## Acceptance criteria

- `pnpm parity:api:arms:report` lists none of the pairs above, or the arm left over carries an `@inventedArm` receipt whose language limit is stated in the PR.
