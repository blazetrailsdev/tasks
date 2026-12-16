---
title: "rails-8-1-4-1-activerecord-define-attribute-methods-schema-cache-test"
status: claimed
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-16T16:24:49Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-only-columns-and-base-tests` (trails#11497).

`AttributeMethodsTest > #define_attribute_methods doesn't connect to the database when schema cache is present`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/attribute_methods_test.rb:1173-1196`): needs a
`with_temporary_connection_pool` test helper (`vendor/rails/v8.1.4.1/activerecord/test/cases/helper.rb`).
TS: `packages/activerecord/test/cases/attribute-methods.test.ts`.

## Acceptance criteria

- [ ] `with_temporary_connection_pool` ported as a test helper at its Rails name.
- [ ] The test ported into `attribute-methods.test.ts` with its Rails name.
