---
title: "visibility-gate-ignores-private-class-method"
status: in-progress
updated: 2026-12-28
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11989
claim: "2026-12-28T14:20:17Z"
assignee: "a-ruby-writer-that-only-assigns-is-not-paired"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/extract-ruby-api.rb` has no arm for `private_class_method`, so a singleton
method it hides is `public` in `rails-api.json` and `parity:api:visibility` never compares it. The arm belongs
in the visibility `case` beside `private_constant`: walk an inline `def self.x` argument, then set `private` on
the named entries of `classMethods`. trails#11960 tried it. It corrects 98 methods and leaves 49 ports that are
public where Ruby is private:

- `activerecord` 43, all in `packages/activerecord/lib/associations/builder/{association,belongs-to,collection-association,has-many,has-one,singular-association}.ts`.
  Ruby: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/builder/association.rb:176`,
  `belongs_to.rb:184`, `collection_association.rb:82`, `has_many.rb:21`, `has_one.rb:58`, `singular_association.rb:74`.
- `marcel` 2, `Magic.magicMatch` and `Magic.magicMatchIo` (`vendor/marcel/v1.1.1/lib/marcel/magic.rb:150`).
- `redis` 2, `Reducers.collectFieldsTokens` and `Reducers.collectSortbyTokens`
  (`vendor/redis/v6.1.1/lib/redis/commands/modules/search/aggregation.rb:358,370`).
- `activesupport` 1, `packUuidNamespace` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/digest/uuid.rb:74`).
- `flipper` 1, `Typecast.toUtf8` (`vendor/flipper/v1.5.1/lib/flipper/typecast.rb:104`).

It also removes false advisory rows that call a correct `private` port too narrow (`crass` parser, `Sanitize::Config`,
`ActiveModel::Naming`, `SchemaCache.read`).

## Acceptance criteria

- [ ] `private_class_method :a, :b` and `private_class_method def self.a` make those singleton methods `private`
      in `rails-api.json`, with an extractor test.
- [ ] Each of the 49 ports is `private` / `protected` and `@internal`, and no `visibility-mark.json` is added.
