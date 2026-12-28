---
title: "DelegateClass forwards to_s/inspect to the delegate like Ruby's Delegator"
status: draft
updated: 2026-09-15
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby's `Delegator` undefines `to_s` and `inspect` from its `Kernel` copy
(`vendor/ruby/v3.3.11/lib/delegate.rb:44-49`), so `method_missing` (`:82-93`) forwards both to
`__getobj__`. The `to_s` half has landed: `DelegateClass` and `Delegator` forward `toString`
(`packages/ruby-compat/lib/delegate.ts:133,321`), and `formatForInspect` returns the filter result
(`packages/activerecord/lib/attribute-methods.ts:524`).

Two parts are left:

- `inspect` is only left out of the generated forwarders (`delegate.ts:171`); no explicit forwarder is
  defined beside `toString`.
- `unwrapDelegator` (`packages/activerecord/lib/log-subscriber.ts:30-34`) still unwraps String
  delegators before `JSON.stringify`, which stands in for Rails' `binds.inspect`
  (`activerecord/lib/active_record/log_subscriber.rb`).

## Acceptance criteria

- `inspect` / `rbInspect` on a `DelegateClass` or `SimpleDelegator` instance gives the delegate's
  `inspect`, with a test.
- `unwrapDelegator` is deleted, with `BindParameterTest > binds with filtered attributes` still green.
