---
title: "The optional-call gate misses super.m?.() against a Ruby super"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

The optional-call gate counts `superMethod(this, "create")?.()` against a bare Ruby `super`, but not `super.create?.()`. `recordCallSite` in `packages/parity/lib/api-compare/extract-ts-api.ts` records the second as a site named `create`, which never pairs with Ruby's `super`. Found in review of trails#12203.

Ruby calls `super` unconditionally: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/test_fixtures.rb:9-12`. The converged port calls `super.create()` with no `?.`. The call-set gate already accepts `super.<m>()` for a bare `super` (the `rc === "super"` arm of `packages/parity/lib/api-compare/compare.ts`), and it is the usual spelling in package code. No `super.m?.()` was found in `packages/*/lib`, so no mark is wrong today.

Also, a `!` on the callee (`a?.visit!(1)`, `a.visit!?.(1)`) records no site at all. The one use found, `packages/rackup/lib/stream.ts:190`, sits behind a `respond_to?` check.

## Acceptance criteria

- [ ] `super.<m>?.()`, where `<m>` is the enclosing method, is counted against an unconditional Ruby `super`. The argument gate's rows do not change.
- [ ] `super.<other>?.()` is not read as `super`.
- [ ] A call whose callee carries `!` is recorded under its name, with `optional` where it has a `?.`.
- [ ] `extract-ts-api.test.ts` covers each. New rows are converged or receipted; a mark that rises carries a `Raises-mark:` trailer.
