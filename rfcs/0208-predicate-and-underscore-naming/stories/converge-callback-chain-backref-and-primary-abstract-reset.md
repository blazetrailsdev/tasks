---
title: "converge-callback-chain-backref-and-primary-abstract-reset"
status: done
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10958
claim: "2026-12-01T13:07:22Z"
assignee: "converge-callback-chain-backref-and-primary-abstract-reset"
blocked-by: null
closed-reason: null
---

## Context

trails#10926 receipted two invented `_` names CONVERGEABLE instead of PERMANENT, because neither is a language-forced deviation:

- `packages/activesupport/lib/callbacks.ts` `CallbackSequence#_callbackChain`, written at `callbacks.ts:739,910,925`. Rails' `CallbackSequence` (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/callbacks.rb:518`) holds no back-reference to its chain.
- `packages/activerecord/lib/inheritance.ts` `__resetPrimaryAbstractClass`, a test-only reset of the application-record seat used by `test/cases/primary-class.test.ts` and `connection-handling.trails.test.ts`. Rails resets that state through `ActiveRecord::Base.application_record_class = nil` in its tests (`inheritance.rb` `primary_abstract_class`).

## Acceptance criteria

- [ ] `_callbackChain` is gone: whatever reads it gets the chain the way Rails' callers do.
- [ ] `__resetPrimaryAbstractClass` is gone: tests reset through the Rails-named writer.
- [ ] Both CONVERGEABLE receipts are removed.
