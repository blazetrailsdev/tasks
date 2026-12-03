---
title: "plain-js-super-over-a-seated-module-accessor-fails-loudly"
status: in-progress
updated: 2026-12-03
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11033
claim: "2026-12-03T03:41:41Z"
assignee: "plain-js-super-over-a-seated-module-accessor-fails-loudly"
blocked-by: null
closed-reason: null
---

## Context

Rails' documented way to wrap a `has_secure_password` accessor is `def password=(v); ...; super; end` (`vendor/rails/v8.0.5.2/activemodel/test/models/user.rb:19-23`), reaching the writer `InstanceMethodsOnActivation#initialize` defines (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/secure_password.rb:186-194`).

Since trails#11008 the activation module is copied onto the model, with nothing in the prototype chain above it. The supported spelling is `rbCallSuper(this, <own setter>, v)` (operator ruling 2026-12-02, CLAUDE.md § "A module included by an open set of classes binds `super` at include time"). The spelling a JS author reaches for first, `super.password = v`, finds no setter on the superclass and writes an own data property on the record: `password_digest` is never set, no error is raised, and the record saves without a password. `docs/claude-md-decision-history.md` records that nothing makes this loud.

The same holds for any own method or accessor over a module method `include()` seated beneath it (`seatDisplaced`, `packages/ruby-compat/lib/include.ts`).

## Acceptance criteria

- [ ] A model that overrides a `has_secure_password` writer and writes `super.password = v` gets an error naming `rbCallSuper`, at class definition, at include, or at the first call, in place of a silent own-property write. The mechanism is decided with the operator before it is built (a lint rule over `super.<name>` in a class whose `include()`/`hasSecurePassword` displaces `<name>`, a type-level error, or a runtime trap are the candidates).
- [ ] A test in `packages/activemodel/test/secure-password.trails.test.ts` pins it.
- [ ] The guides or README section on `has_secure_password` shows the `rbCallSuper` spelling for an overridden writer.
