---
title: "Scaffold overrides that take more required parameters"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12056
claim: "2026-12-30T03:24:49Z"
assignee: "app-migration-readiness-names-apply-app-inflection-rules"
blocked-by: null
closed-reason: null
---

## Context

`ScaffoldedFile#parameters` in `packages/app-parity/lib/scaffold.ts:456` reconciles only the keywords
of an override with those of the method it overrides (trails#12042, trails#12052). Ruby also lets an
override take more required parameters than the overridden method. For

```ruby
class Memory
  def close = 1
  def find(id) = 1
end
class SharedMemory < Memory
  def close(reason:) = 1
  def find(id, scope) = 1
end
```

the scaffold keeps each method's own parameters, so `tsc` reports TS2416 on both overrides: each needs
more arguments than the base declares. `#overridden` (`scaffold.ts:427`) already finds the base method.
`docs/porting/override-arity.md` holds the settled forms for ported code.

## Acceptance criteria

- Both files of the example typecheck, and each method still names every parameter of its Ruby method.
- `packages/app-parity/test/scaffold.test.ts` covers an added positional and an added options object,
  and fails without the change.
