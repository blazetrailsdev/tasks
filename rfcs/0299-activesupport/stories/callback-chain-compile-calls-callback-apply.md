---
title: "Callback#apply exists and CallbackChain#compile calls it"
status: draft
updated: 2026-12-26
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `ActiveSupport::Callbacks::Callback` has a public `apply`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/callbacks.rb:300-302`,
`compiled.apply(callback_sequence)`), and `CallbackChain#compile` calls it:
`callback.apply(callback_sequence)` at `:620` and `:627`.

`packages/activesupport/lib/callbacks.ts` has no `apply` on `Callback` (`:550`). Its
`compile` reaches past it with `callback.compiled.apply(callbackSequence)` in both arms
(`:897`, `:911`). `parity:api` does not report it, because `Before`, `After` and `Around`
in the same file have an `apply`.

## Acceptance criteria

- [ ] `Callback` has `apply(callbackSequence)` returning `this.compiled.apply(callbackSequence)`.
- [ ] Both arms of `CallbackChain#compile` call `callback.apply(callbackSequence)`.
