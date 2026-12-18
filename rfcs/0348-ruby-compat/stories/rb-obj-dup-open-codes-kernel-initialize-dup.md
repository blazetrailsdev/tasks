---
title: "ruby-compat: rbObjDup / rbObjClone open-code the initialize_copy fallback Kernel now defines"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: code shape"
---

## Context

Restated 2026-12-07 against trails `159a4e5e22` (carrier deleted by
trails#11215; this story never depended on it).

ruby-compat's `Kernel` (`packages/ruby-compat/lib/include.ts:2065-2089`) now
defines `initializeCopy`, `initializeDup` and `initializeClone`, each sending
`initialize_copy` as `rb_obj_init_dup_clone` / `rb_obj_init_clone` do
(`vendor/ruby/v3.3.11/object.c:654`, `:669`).

`initCopyHook` (`include.ts:1750-1764`), called from `rbObjClone` /
`rbObjDup` (`include.ts:1466`, `:1486`, `:1516`, `:1543`), still open-codes the
fallback: it tries the hook, then `initializeCopy` itself. `rb_obj_dup`
(`object.c:591`) sends `initialize_dup` unconditionally; the fallback is
`Kernel`'s method.

## Acceptance criteria

- [ ] `initCopyHook` holds no `initializeCopy` fallback of its own; a receiver
      that defines only `initializeCopy` reaches it through `Kernel`'s
      `initializeDup` / `initializeClone`.
- [ ] A ruby-compat test covers a module `initializeClone` that calls `super`
      (`rbCallSuper`) and reaches `Kernel#initializeClone`.
