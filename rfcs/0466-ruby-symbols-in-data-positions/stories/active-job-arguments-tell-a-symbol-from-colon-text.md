---
title: "Active Job: a string argument that starts with a colon stays a String"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: serializers
packages: ["activejob", "solid-queue"]
deps: ["ruby-compat-core-answers-a-js-symbol"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12000
claim: "2026-12-28T16:05:39Z"
assignee: "active-job-arguments-tell-a-symbol-from-colon-text"
blocked-by: null
closed-reason: null
---

## Context

`serializeArgument` (`packages/activejob/lib/arguments.ts:126`) stores the text `":)"` as
`{"_aj_serialized":"ActiveJob::Serializers::SymbolSerializer","value":")"}`. Rails stores the String
(`vendor/rails/v8.1.4.1/activejob/lib/active_job/arguments.rb:42-53`). trails reads it back as `":)"`, but a
Rails worker on the same queue receives a Symbol. Keys have the same fault at `arguments.ts:139,225,227`
(`arguments.rb:62,160-170`).

## Acceptance criteria

- [ ] A string argument, a string key and a nested string are stored as they are.
- [ ] `Symbol.for("fast")` is stored through `SymbolSerializer` and comes back as the same JS symbol.
- [ ] A Symbol key is a JS symbol key of a ruby-compat `Hash`. A plain object's keys are Strings, and `_aj_symbol_keys` lists only real Symbols.
- [ ] Jobs already queued: a `SymbolSerializer` payload still deserializes. The PR body states that text queued by the old code arrives as a Symbol, so a deploy should drain the queue first.
- [ ] `argument-serialization.test.ts` spells Rails' Symbols as JS symbols, with names unchanged.
- [ ] Every `lib` caller that enqueues a job with a colon-spelled Symbol is found and passes a JS symbol. The PR body lists them, and says what an app that does the same must change.
