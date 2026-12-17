---
title: "activerecord-migration-respond-to-missing"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11524
claim: "2026-12-17T01:51:07Z"
assignee: "activemodel-normalization-and-dirty-are-concerns"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-migration-respond-to-and-schema-loading-tests`
(the schema-loading half shipped). `test_respond_to_for_migration_method`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/migration_test.rb:468-481`) needs
`Migration#respond_to_missing?` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb:1179-1181`)
and the class-level one (`migration.rb:786-789`), neither ported in
`packages/activerecord/lib/migration.ts`. `undef_method` ports as `rbModUndefMethod`
(`packages/ruby-compat/lib/object.ts`).

Blocker: the instance arm is `execution_strategy.respond_to?(method)`, and
`DefaultStrategy#respondToMissing` (`packages/activerecord/lib/migration/default-strategy.ts`)
is async because `Migration#connection` is, while `rbObjRespondTo` must answer synchronously
(it raises on a promise from `isRespondTo`; `basicObjRespondTo` reads a promise as truthy).

## Acceptance criteria

- [ ] `respondToMissing` ported on `Migration` (instance and static) with a synchronous answer.
- [ ] `respond to for migration method` ported into `migration.test.ts` with Rails' name.
