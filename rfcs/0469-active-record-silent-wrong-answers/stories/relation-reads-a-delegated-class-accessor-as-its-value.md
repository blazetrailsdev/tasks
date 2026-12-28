---
title: "A relation reads a delegated class accessor as its value, not a function"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

A Rails relation answers any class method of its model: `method_missing` runs `scoping { model.public_send(method, ...) }`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/delegation.rb`, `ClassSpecificRelation#method_missing`).
Inside a scope body, `expire_password_after` therefore reads the class setting.

A Ruby class accessor is a property in trails, and the relation proxy (`packages/activerecord/lib/relation.ts:300-301`)
answers every delegated name with a function. Measured on a model whose `expirePasswordAfter` is `7889238`:

- `relation.expirePasswordAfter` is a function, not the number.
- `relation.expirePasswordAfter()` raises `TypeError: model[method] is not a function`, from `methodMissing`
  (`packages/activerecord/lib/relation/delegation.ts:144-148`).

Neither spelling reads the setting. It broke both expired-password scopes in devise-security on every call until
trails#11715 read them as `this.model.expirePasswordAfter`
(`vendor/devise-security/v0.18.0/lib/devise-security/models/password_expirable.rb:23-24` writes a bare
`expire_password_after`).

`relation-type-hides-model-class-methods` covers the types of delegated methods, not this runtime read.

## Acceptance criteria

- Reading a delegated name that is an accessor or data property on the model class answers its value, evaluated inside
  `scoping`; a delegated method still answers a function.
- A static declared as a getter that answers a function is covered by a test, so the rule for telling the two apart is
  pinned.
- The two scopes in `packages/devise-security/lib/models/password-expirable.ts` read `this.expirePasswordAfter`, and
  `PasswordExpirableRelation` is deleted.
