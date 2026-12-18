---
title: "ruby-compat: undefined-method messages use nameErrMesgReceiver for the receiver phrase"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "activesupport"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: message cosmetics"
---

## Context

trails#9718 added `nameErrMesgReceiver` (`packages/ruby-compat/src/object.ts`), the receiver phrase of MRI's `name_err_mesg_to_str` (`vendor/ruby/v3.3.11/error.c:2325-2390`): `nil` / `true` / `false`, `module M`, `class C`, else `an instance of C`. Other `undefined method` raises still hand-roll the phrase as `an instance of ${…constructor.name}` or `rbObjClassname`. That spelling is wrong for a nil, boolean, class or module receiver:

- `packages/ruby-compat/src/array.ts:797-798`, `:828-829` (`first` / `last`)
- `packages/ruby-compat/src/method.ts:156`
- `packages/ruby-compat/src/numeric.ts:167`
- `packages/ruby-compat/src/method-missing-proxy.ts:180`
- `packages/ruby-compat/src/include.ts:1680` (`super: no superclass method`)
- `packages/activesupport/src/delegation.ts` `generateMethodMissing` (`for an instance of ${obj.constructor.name}`)

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `generateMethodMissing`'s helpers in `packages/activesupport/lib/delegation.ts:205`, `:228` use `nameErrMesgReceiver`; `:448` does not.
- Still hand-rolled in ruby-compat: `array.ts:1339`, `:1371`, `method.ts:156`, `numeric.ts`, `include.ts:1372`, `:2240` and `delegate.ts:261`.

## Acceptance criteria

- [ ] Each site still hand-rolled builds its receiver phrase with `nameErrMesgReceiver`.
- [ ] A test pins a class receiver's message at one converted site.
