---
title: "app-migration-readiness-status-per-owner"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11924
claim: "2026-12-27T03:59:43Z"
assignee: "app-migration-gems-level"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:app --readiness` takes a Rails method's status from
`api-comparison.json` (`packages/parity/lib/api-compare/readiness-manifest.ts`).
The comparison keeps one row per Ruby file, seat (class or instance) and name:
`dedupeRubyMethodInto` in `packages/parity/lib/api-compare/compare.ts` records the
first owner only. When two classes in one Ruby file define a name and trails ports
it on one of them, both read as ported.

Example: `CheckConstraintDefinition#validated?`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:187`)
reads as ported, but trails has `isValidated` only on `ForeignKeyDefinition`
(`packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts:191`).
`CheckConstraintDefinition` there has `isValidate` only.
`ActiveSupport::Callbacks::Callback#apply` (`active_support/callbacks.rb:300`) is
the same: only `Before`, `After` and `Around` have `apply`.

A first attempt flagged a matched name whose sibling owner has a TS class of the
same short name, without a superclass, that lacks the member. It listed 34 rows.
Many were wrong: 11 were `ActionView::Helpers::FormHelper` methods (`text_area`,
`hidden_field`, `fields_for`), which the TS class of that name does not hold, and 14
were `initialize`, where the TS class may have an implicit constructor. So an owner's
short name in the file is not enough evidence.

## Acceptance criteria

- [ ] The comparison emits a status per owner for a name that more than one owner in
      a Ruby file defines on one seat, without changing any `parity:api` percentage.
- [ ] `CheckConstraintDefinition#validated?` and `Callbacks::Callback#apply` read as
      unported in the readiness manifest until they are ported.
- [ ] Ported `FormHelper` methods and implicit constructors still read as ported.
- [ ] An inherited, mixed-in or property port counts as ported for its owner.
- [ ] A unit test covers two owners of one name, one ported and one not.
