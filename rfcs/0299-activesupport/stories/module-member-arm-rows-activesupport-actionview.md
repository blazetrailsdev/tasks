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

Pairing a module member and a top-level function of one name each with its own Rails body newly
measures these pairs in `pnpm parity:api:arms:report`:

- `activesupport/src/callbacks.ts#runCallbacks` (`:1200`, the mixin member): its whole body is one
  `runCallbacks` delegation, against Rails' full `run_callbacks`
  (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/callbacks.rb:97-148`): `count -if -if -if
-loop -if -if -try -loop`.
- `activesupport/src/tagged-logging.ts#tagged` (`:192`): `count +if` against
  `vendor/rails/v8.1.4.1/activesupport/lib/active_support/tagged_logging.rb:141-151`.
- `actionview/src/helpers/cache-helper.ts#isCaching` (`:65`): `count +if`, `-or +and` against
  `CachingRegistry.caching?`, `@caching ||= false`
  (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/cache_helper.rb:300-302`).

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `runCallbacks` no longer has a row in `pnpm parity:api:arms:report`.
- `TaggedLogging#tagged` (`packages/activesupport/lib/tagged-logging.ts:197-209`) and `CachingRegistry.isCaching` (`packages/actionview/lib/helpers/cache-helper.ts:190-196`) still report `count +if`.

## Acceptance criteria

- [ ] `TaggedLogging#tagged` and `CachingRegistry.isCaching` take Rails' control flow, or the row is shown to be an artefact and separated in the comparer. Each leaves the arms report.
- [ ] `pnpm parity:api:calls` and `pnpm parity:api:calls:args` stay green.
