---
title: 'Parity comparers read Symbol.for("name") as the Ruby Symbol :name'
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: rule-and-tooling
packages: ["parity"]
deps: ["data-symbol-rule-in-claude-md"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12000
claim: "2026-12-28T16:04:56Z"
assignee: "parity-comparers-accept-a-js-symbol"
blocked-by: null
closed-reason: null
---

## Context

The comparers match a Ruby Symbol to a TS string, with or without the colon:
`packages/parity/lib/api-compare/literals.ts:144-179`, `api-compare/call-args.ts:266-302,1033-1047,1579-1659`
and `test-compare/assertion-values.ts`. A ported line that says `Symbol.for("fast")` would show as a
mismatch in `parity:api:calls:args` and in the assertion comparer.

## Acceptance criteria

- [ ] `Symbol.for("name")` matches `:name` in all three, with the same casing rules as the string forms.
- [ ] It does not match the String `"name"`.
- [ ] At a Symbol-discriminated parameter, both the colon form and the JS symbol match, and a bare string still fails.
- [ ] No committed mark rises.
