---
title: "activesupport, actionview: tagged and isCaching add an if arm Rails does not have"
status: ready
updated: 2026-11-16
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport", "actionview"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two module members report an arm Rails does not have in `pnpm parity:api:arms:report`:

- `packages/activesupport/lib/tagged-logging.ts#tagged` (`:197-209`): `count +if`, from splitting the block off the arguments. Rails is `vendor/rails/v8.1.4.1/activesupport/lib/active_support/tagged_logging.rb`, `TaggedLogging#tagged`.
- `packages/actionview/lib/helpers/cache-helper.ts#isCaching` (`:190-196`): `count +if`, `-or +and`. Rails is `ActiveSupport::IsolatedExecutionState[:action_view_caching] ||= false` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/cache_helper.rb:300-302`).

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `runCallbacks` no longer has a row in `pnpm parity:api:arms:report`.
- `TaggedLogging#tagged` (`packages/activesupport/lib/tagged-logging.ts:197-209`) and `CachingRegistry.isCaching` (`packages/actionview/lib/helpers/cache-helper.ts:190-196`) still report `count +if`.

## Acceptance criteria

- [ ] `TaggedLogging#tagged` and `CachingRegistry.isCaching` take Rails' control flow, or the row is shown to be an artefact and separated in the comparer. Each leaves the arms report.
- [ ] `pnpm parity:api:calls` and `pnpm parity:api:calls:args` stay green.
