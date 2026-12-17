---
title: "ruby-compat: instanceof rbCInteger answers for a number without activesupport loaded"
status: draft
updated: 2026-12-17
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby's `3.kind_of?(Integer)` is core (`rb_obj_is_kind_of`, `vendor/ruby/v3.3.11/object.c:889`) and needs no ActiveSupport. In trails, `3 instanceof rbCInteger` is true only after activesupport's `Duration` module has loaded: `packages/activesupport/lib/duration.ts:836` defines `Symbol.hasInstance` on `rbCNumeric`, and `rbCInteger` / `rbCFloat` (`packages/ruby-compat/lib/numeric-class.ts`) inherit it. Without activesupport the same expression is false.

Rails' `Duration#is_a?` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/duration.rb:330-333`) only adds the Duration case (`Duration == klass || value.is_a?(klass)`); it does not supply `Integer`'s own answer for a number.

Found in trails#11518. tzinfo's `timestamp.test.ts` asserts `toBeInstanceOf(rbCInteger)` on numbers, so it fails in the `runtime` vitest project and tzinfo stays in `other` (see the comment above `RUNTIME_PACKAGES` in `vitest.config.ts`). tzinfo cannot import activesupport, because activesupport depends on tzinfo. Rewriting the assertions to `rbObjIsKindOf` raised tzinfo's `assertion-kind-mismatch` count by 66.

## Acceptance criteria

- [ ] ruby-compat seats the core answer itself, so `3 instanceof rbCInteger`, `1.5 instanceof rbCFloat` and both against `rbCNumeric` are true with only ruby-compat loaded, by way of `rbObjIsKindOf`.
- [ ] activesupport's hook adds only the Duration case, and `Duration` still answers as `duration.rb:330-333` does.
- [ ] tzinfo moves to `RUNTIME_PACKAGES` with its assertions unchanged, and the tzinfo comment in `vitest.config.ts` is removed.
