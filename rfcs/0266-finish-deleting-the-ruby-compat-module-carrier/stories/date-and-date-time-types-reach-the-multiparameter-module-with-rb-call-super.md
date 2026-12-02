---
title: "date-and-date-time-types-reach-the-multiparameter-module-with-rb-call-super"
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

`ActiveModel::Type::Date#value_from_multiparameter_assignment` (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/type/date.rb:74-77`) and `ActiveModel::Type::DateTime#value_from_multiparameter_assignment` (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/type/date_time.rb:79-85`) call `super`, which reaches the method `Helpers::AcceptsMultiparameterTime#initialize` defines (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/type/helpers/accepts_multiparameter_time.rb:40-47`).

trails spells that `super` as `rbModInstanceMethod({ prototype: acceptsMultiparameterTime }, "valueFromMultiparameterAssignment").bindCall(this, values)` in `packages/activemodel/lib/type/date.ts` and `packages/activemodel/lib/type/date-time.ts`: the module instance wrapped as if it were a class, read by name.

trails#11008 made `include()` seat a module method beneath a method the class defines itself, so a class's `super` into an included module is `rbCallSuper(this, own, ...args)` (CLAUDE.md § "A module included by an open set of classes binds `super` at include time"). Both sites are exactly that case and were left on the older spelling.

## Acceptance criteria

- [ ] `DateType#valueFromMultiparameterAssignment` and `DateTimeType#valueFromMultiparameterAssignment` call `rbCallSuper(this, <own method>, values)` at the position of Rails' `super`, and neither file imports `rbModInstanceMethod`.
- [ ] `packages/activemodel/test/type/date.test.ts`, `date-time.test.ts` and the `accepts-multiparameter-time*.trails.test.ts` files pass unchanged.
- [ ] `pnpm parity:api:calls` and `pnpm parity:api:calls:args` are no worse for `type/date.ts` and `type/date-time.ts`; a baseline row or receipt that existed only for the `rbModInstanceMethod` spelling is deleted.
