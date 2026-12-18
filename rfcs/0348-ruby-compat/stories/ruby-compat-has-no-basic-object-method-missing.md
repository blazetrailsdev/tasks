---
title: "Port BasicObject#method_missing so a methodMissing override has a super to call"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "thor"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new surface for a fixture"
---

## Context

`MyScript#method_missing` (`vendor/thor/v1.3.2/spec/fixtures/script.thor:133-139`) calls `super`
for `:boom!`, which reaches `BasicObject#method_missing` (`rb_method_missing`,
`vendor/ruby/v3.3.11/vm_eval.c:919`) and raises `NoMethodError`.

ruby-compat has no port of it. `sendInternal` (`packages/ruby-compat/src/object.ts:809-818`)
builds the `NoMethodError` inline when a receiver has no `methodMissing`, so a class that
defines `methodMissing` has nothing to call for its `super` arm. The fixture
(`packages/trailties/src/thor/test-helpers/fixtures/script.ts`, `MyScript#methodMissing`) throws
`new NoMethodError(...)` itself, repeating that message format.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `Kernel.methodMissing` is the port (`packages/ruby-compat/lib/include.ts:2238`). `sendInternal` still builds its own error, and so does the thor fixture (`packages/thor/test/fixtures/script.ts:190`).

## Acceptance criteria

- [ ] `sendInternal` raises through `Kernel.methodMissing` in place of building its own `NoMethodError`.
- [ ] `MyScript#methodMissing`'s `"boom!"` arm calls it as its `super`, in place of constructing the error.
- [ ] The message each raises is unchanged.
