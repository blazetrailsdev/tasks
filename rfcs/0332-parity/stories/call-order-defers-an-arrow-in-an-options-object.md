---
title: "call-order-defers-an-arrow-in-an-options-object"
status: draft
updated: 2027-01-01
rfc: "0332-parity"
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

The call-order check reads an arrow inside an options object as running before the
call. `collectCalls` defers only a function passed directly as an argument
(`packages/parity/lib/api-compare/extract-ts-api.ts:9501`, `n.arguments.filter(isFunctionArgument)`),
so `f(x, { default: () => new Y() })` records `constructor, f`. The Ruby side collects
every lambda argument, keyword values included, and walks them after the call
(`packages/parity/lib/api-compare/extract-ruby-api.rb:5581-5613`, `walk_arg_node` and
`lambdas`), so `f x, default: -> { Y.new }` records `f, new`.

A faithful port therefore gets an `order:constructor,…` row. Two sites in
`packages/flipper/lib/cloud/configuration.ts` hoist the arrow to a local to avoid it:
`setupAdapter` and `setupTelemetry`. Rails writes both lambdas inline
(`vendor/flipper/v1.5.1/lib/flipper/cloud/configuration.rb:334` and `:354-356`).

## Acceptance criteria

- [ ] A function that is a property value of an object-literal argument is walked after
      the call, as the Ruby extractor does, with an extractor test.
- [ ] `setupAdapter` and `setupTelemetry` pass their default arrows inline.
- [ ] Any `order:` baseline row this makes stale is deleted; none is added.
