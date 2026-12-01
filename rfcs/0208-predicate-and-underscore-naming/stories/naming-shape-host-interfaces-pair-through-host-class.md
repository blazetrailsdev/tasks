---
title: "Naming-shape labels pair host interfaces through their host class"
status: done
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10958
claim: "2026-12-01T13:07:22Z"
assignee: "converge-callback-chain-backref-and-primary-abstract-reset"
blocked-by: null
closed-reason: null
---

## Context

`labelNamingShapes` (`scripts/api-compare/naming-shape.ts`, trails#10911) pairs a TS class or interface with the Ruby entities of its own mapped file and their ancestors. A host interface that types members which Rails defines in another file (one the host's module includes) misses them. So `PrimaryKeyRecord#_readAttribute`, `#_writeAttribute` and `#_queryAttribute` (`packages/activerecord/lib/attribute-methods/primary-key.ts`) are labelled `invented`. Rails defines `_read_attribute` at `vendor/rails/v8.0.5.2/activerecord/lib/active_record/attribute_methods/read.rb:35` and `_write_attribute` at `write.rb:36`. `InstanceMethodHost#_attributes` (`attribute-methods.ts`) is mislabelled the same way, though `@attributes` is set in `core.rb:471-477`. Of the 43 invented-public AR declarations measured in #10911, about a third are this kind of mis-pairing.

## Acceptance criteria

- [ ] A host interface is paired with the Ruby entity its host class (the class whose `this` type it is) resolves to, so `PrimaryKeyRecord`'s members pair through `ActiveRecord::Base`'s ancestors.
- [ ] `_readAttribute` / `_writeAttribute` / `_queryAttribute` on `primary-key.ts` hosts label `rails-underscore`, and `InstanceMethodHost#_attributes` labels `ivar`. Each has a unit test.
- [ ] The AR `invented` public count drops by exactly the re-paired rows, and the PR body lists them.
