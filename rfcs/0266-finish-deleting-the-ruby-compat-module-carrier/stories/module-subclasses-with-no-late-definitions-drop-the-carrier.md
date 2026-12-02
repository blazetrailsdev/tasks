---
title: "AcceptsMultiparameterTime and InstanceMethodsOnActivation are plain classes whose instances are modules"
status: in-progress
updated: 2026-12-02
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: no-ruling
packages: [activemodel]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11008
claim: "2026-12-02T11:56:40Z"
assignee: "module-subclasses-with-no-late-definitions-drop-the-carrier"
blocked-by: null
closed-reason: null
---

## Context

Two of Rails' seven `class X < Module` define every method inside `initialize` and are then included:

- `ActiveModel::Type::Helpers::AcceptsMultiparameterTime` (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/type/helpers/accepts_multiparameter_time.rb:6`), ported at `packages/activemodel/lib/type/helpers/accepts-multiparameter-time.ts:46`. Its constructor includes `InstanceMethods` and defines `valueFromMultiparameterAssignment`.
- `ActiveModel::SecurePassword::InstanceMethodsOnActivation` (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/secure_password.rb:182`), ported at `packages/activemodel/lib/secure-password.ts:134`.

Both `extends Module` and call `this.defineMethod` / `this.moduleEval` / `this.include`.

`include()` already accepts an instance of a plain class as a module. Checked against `packages/ruby-compat/dist` on trails `b93373ccb0`: its own enumerable members (accessors included) are copied as instance methods; its class's methods are not copied; `isModuleIncluded` and `includedModules` report it; `rbObjClass(mod)` answers the class; the `included` symbol hook fires; `rbCallSuper` from a copied method reaches the host's superclass method.

## Prior art

`converge-accepts-multiparameter-time-to-a-real-mixin` (trails#6778) and `secure-password-activation-module-and-max-length-constant` made these two real `Module` subclasses; that was the convergence onto Rails' shape, and this story keeps the shape while removing the carrier under it. Neither has a live include, so the owner ruling the blocked RFC 0123 stories wait on does not apply.

## Acceptance criteria

- [ ] Neither class extends `Module`. Each constructor writes the module's instance methods as own enumerable members of `this`, in the order Rails' `initialize` defines them.
- [ ] `AcceptsMultiparameterTime`'s `include InstanceMethods` is `include(this, InstanceMethods)` or an equivalent that keeps `InstanceMethods` reported as included by the host.
- [ ] `assertValidValue`'s `super` still reaches the type's own method (`rbCallSuper`).
- [ ] A ruby-compat test in `include.test.ts` pins the contract this shape relies on, for a module that is an instance of a plain class: own enumerable members and accessors are copied; the class's methods are not; `isModuleIncluded` and `includedModules` report it; `rbObjClass(mod)` is the class; the `included` hook fires; `rbCallSuper` from a copied method reaches the host's superclass method.
- [ ] The date, date-time, time and secure-password tests pass unchanged.
- [ ] `pnpm parity:modules:tighten` is run and the lowered marks committed.
