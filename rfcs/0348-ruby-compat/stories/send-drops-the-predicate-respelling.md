---
title: "sendInternal drops the foo? to isFoo respelling"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: cleanup"
---

## Context

`sendInternal` (`packages/ruby-compat/lib/object.ts`) still respells a `foo?` name as `isFoo` (`camelized("is_" + ...)`) for two arms: `OBJECT_METHOD_TABLE` and the Numeric table's `isOdd` / `isEven`. `rbObjRespondTo(x, "in?")` does not do the same respelling, so `respond_to?` and `send` still disagree for those names. CLAUDE.md § "A dispatch by name is spelled directly" says not to widen send's name guessing; this is the remaining instance (reviewer finding on trails#11110). MRI has one name per entry (`rb_method_entry`, `vendor/ruby/v3.3.11/vm_method.c:1229`).

## Acceptance criteria

- The `predicate` respelling is removed from `sendInternal`; each caller that sends `odd?` / `even?` / `in?` (Rails' `NUMBER_CHECKS` in activemodel's numericality validator, `Object#in?` callers) spells the TS name directly.
- `rbFSend(3, "isOdd")` and `rbObjRespondTo(3, "isOdd")` agree; no `?`-spelled send remains in non-test code.
