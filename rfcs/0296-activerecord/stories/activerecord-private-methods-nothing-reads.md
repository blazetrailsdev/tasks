---
title: "The private methods of activerecord nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:dead` (trails#11901) counts these as `unreadPrivate`: Ruby makes the method private and
no package's source reads, spells or builds its name, so the port is reached by nothing but tests.

| port                                                                                                                                                 | Ruby                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `ConnectionHandler#poolManagers` (`packages/activerecord/lib/connection-adapters/abstract/connection-handler.ts:241`)                                | `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_handler.rb:250` |
| `WhereClause#referencedColumns` (`packages/activerecord/lib/relation/where-clause.ts:212`)                                                           | `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/where_clause.rb:119`                           |
| `AsyncHelper#assertAsyncEqual` (`packages/activerecord/test/support/async-helper.ts:3`)                                                              | `vendor/rails/v8.1.4.1/activerecord/test/support/async_helper.rb:5`                                           |
| `DeprecatedAssociationsTestHelpers#assertDeprecatedAssociation` (`packages/activerecord/test/support/deprecated-associations-test-helpers.ts:11`)    | `vendor/rails/v8.1.4.1/activerecord/test/support/deprecated_associations_test_helpers.rb:5`                   |
| `DeprecatedAssociationsTestHelpers#assertNotDeprecatedAssociation` (`packages/activerecord/test/support/deprecated-associations-test-helpers.ts:36`) | `vendor/rails/v8.1.4.1/activerecord/test/support/deprecated_associations_test_helpers.rb:17`                  |
| `Serialized#instanceVariablesToInspect` (`packages/activerecord/lib/type/serialized.ts:101`)                                                         | `vendor/rails/v8.1.4.1/activerecord/lib/active_record/type/serialized.rb:71`                                  |

MRI's `Kernel#inspect` calls `instance_variables_to_inspect`; the test-support helpers are for tests, which the gate does not read as callers.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
