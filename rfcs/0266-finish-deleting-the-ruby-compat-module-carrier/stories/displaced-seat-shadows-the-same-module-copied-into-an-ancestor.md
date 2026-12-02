---
title: "displaced-seat-shadows-the-same-module-copied-into-an-ancestor"
status: in-progress
updated: 2026-12-02
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11024
claim: "2026-12-02T19:25:53Z"
assignee: "date-and-date-time-types-reach-the-multiparameter-module-with-rb-call-super"
blocked-by: null
closed-reason: null
---

## Context

trails#11008 made `include()` seat a module method beneath a method the class defines itself (`seatDisplaced`, inside `rbModAppendFeatures`, `packages/ruby-compat/lib/include.ts`), so the class's `super` is `rbCallSuper(this, own, ...)` (CLAUDE.md § "A module included by an open set of classes binds `super` at include time"). To let the seated module method's own `super` continue upward, it also seats that module method's slot on the class's prototype.

A function has one super slot (`superSlotFor`, `packages/ruby-compat/lib/method-cache.ts`), read off the receiver. When the same module is also copied into an ancestor of that class, the lower seat shadows the ancestor's. The ancestor's copy, reached by the class's JS `super.foo()`, then resumes from the wrong place.

Found on `packages/activerecord/test/cases/test-case.ts`: `TestCase#afterTeardown` inlines `ActiveRecord::TestFixtures#after_teardown` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/test_fixtures.rb`) and calls JS `super.afterTeardown()`; `TestFixtures` is included into it, and later into `ActiveSupport::TestCase` by a load hook. With the seat in place `teardownFixtures` did not run correctly and actionmailbox's `inbound-email.test.ts` saw rows from the previous test (`createAndExtractMessageIdBang` answered null on `RecordNotUnique`). trails#11008 worked around it by listing `afterTeardown` under `static readonly [shadowsIncluded]`, which leaves the name unseated.

Ruby's ancestry for a module included into a subclass and then into its superclass is `[Sub, M, Super, M]` (`include_modules_at`, `vendor/ruby/v3.3.11/class.c:1253`), and each copy's `super` resumes from its own position. `rbCallSuper`'s JSDoc already records that one slot cannot answer from two positions.

## Acceptance criteria

- [ ] A ruby-compat test in `packages/ruby-compat/test/include.test.ts` reproduces it: a class with its own `foo` calling JS `super.foo()`, a module with `foo` calling `rbCallSuper`, included into the class and then into its superclass; the superclass's copy reaches the method beneath the superclass, not the top of the chain.
- [ ] `seatDisplaced` no longer shadows an ancestor's seat for the same function (for example by reading the displaced copy's seat off the link it was seated at, as `rbCallSuper` already does for a twice-seated function), or the limit is ruled permanent by the operator and recorded in CLAUDE.md.
- [ ] `packages/activerecord/test/cases/test-case.ts` drops `afterTeardown` from `shadowsIncluded` if the seat no longer collides, and actionmailbox's `inbound-email.test.ts` still passes.
