---
title: "active_support.rb: port eager_load!, error_reporter and utc_to_local_returns_utc_offset_times"
status: in-progress
updated: 2026-12-09
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11306
claim: "2026-12-09T20:00:52Z"
assignee: "active-support-rb-remaining-singletons"
blocked-by: null
closed-reason: null
---

## Context

trails#11221 mapped `activesupport/lib/active_support.rb` to `packages/activesupport/lib/active-support.ts`
(`libEntryFile` in `vendor/sources.ts`). `parity:api` now scores it 20/25. These are missing:

- `ActiveSupport.eager_load!`: `vendor/rails/v8.0.5.2/activesupport/lib/active_support.rb:94-98`
- `error_reporter` / `error_reporter=` (`singleton_class.attr_accessor :error_reporter`, `:103-104`).
  trails seats it as an `Object.defineProperties` accessor in `active-support.ts`, which the extractor does not credit.
- `utc_to_local_returns_utc_offset_times` / `=`: `:134-140`, delegating to `DateAndTime::Compatibility`.

## Acceptance criteria

- `active_support.rb` scores 25/25 in `pnpm parity:api --package activesupport`: each method is ported at its
  Rails name in `active-support.ts` with the Rails body (delegations included), and `errorReporter` is spelled
  so the gate credits it.
