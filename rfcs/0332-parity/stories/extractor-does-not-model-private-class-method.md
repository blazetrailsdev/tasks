---
title: "extractor-does-not-model-private-class-method"
status: draft
updated: 2026-09-08
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The Ruby extractor (`packages/parity/lib/api-compare/extract-ruby-api.rb`) models `private`,
`protected` and `public`, but not `private_class_method`: extracting
`def self.foo; end; private_class_method :foo` gives `foo` as public. So a singleton method Rails
privatises is scored as public API and is missing from the generated `rails-private-methods.json`, which
`blazetrails/rails-private-jsdoc` and `blazetrails/unbacked-internal-needs-receipt` both read.

Rails 8.1.4.1 has thirteen sites under `vendor/rails/v8.1.4.1/*/lib`. The largest group is the
association builders (`activerecord/lib/active_record/associations/builder/*.rb`); the others are
`schema_dumper.rb:11`, `schema_cache.rb:253`, `activemodel/lib/active_model/naming.rb:348`,
`action_controller/test_case.rb:67`, `action_dispatch/testing/test_request.rb:26`,
`active_storage/image_magick.rb:44` and `core_ext/digest/uuid.rb:74`.

`SchemaCache.read` no longer needs its receipt: it is `private static`
(`packages/activerecord/lib/connection-adapters/schema-cache.ts:363`).

## Acceptance criteria

- [ ] `private_class_method :foo` marks `foo` private in `classMethods`, `public_class_method` marks it
      public, and `private_class_method def self.bar` is read too, each with an extractor test.
- [ ] The TS ports of the names that turn private are hidden as `pnpm parity:api:visibility` and
      `rails-private-jsdoc` ask, in the same PR.
- [ ] `pnpm parity:api` and `pnpm parity:api:extra:gate` are reconciled, with marks tightened, never
      widened.
