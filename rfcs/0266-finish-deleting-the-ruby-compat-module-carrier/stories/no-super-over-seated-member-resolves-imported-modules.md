---
title: "no-super-over-seated-member resolves imported, class and instance modules through type info"
status: in-progress
updated: 2026-12-03
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11046
claim: "2026-12-03T13:26:45Z"
assignee: "memoize-displaced-seat-ambiguity-in-rb-call-super"
blocked-by: null
closed-reason: null
---

## Context

trails#11033 added `blazetrails/no-super-over-seated-member` (`eslint/no-super-over-seated-member.mjs`). It reports `super.<name>` over a member `include()` seats beneath a class (`seatDisplaced`, `packages/ruby-compat/lib/include.ts`), the case where Ruby's `super` (`vendor/rails/v8.0.5.2/activemodel/test/models/user.rb:19-23`) must be `rbCallSuper`. It resolves the seated names only for `hasSecurePassword` and for `include(K, X)` with `X` an object literal in scope. It does not resolve:

- an imported plain-object module (the common case),
- a class module (`static readonly [classModule]`, which `seatDisplaced` also handles),
- a module instance (`include(this, new Mod(...))`, the shape `hasSecurePassword` itself uses, `packages/activemodel/lib/secure-password.ts:55`),
- a superclass declared in another file, so a `super` that superclass answers is reported as a false positive.

## Acceptance criteria

- [ ] The rule reads the included module's member names from type information (`parserServices`), so an imported module, a class module and a module instance are resolved.
- [ ] A superclass in another file that answers the name through a method or accessor suppresses the report, also via type information.
- [ ] RuleTester cases cover each arm; a repo-wide lint run stays clean.
