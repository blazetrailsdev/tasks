---
title: "activerecord-base-no-anonymous-modules-remaining"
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

Follow-up to `rails-8-1-4-1-activerecord-base-tests-remaining`, whose PR folded the
`include(Base, { ... })` literals for Core, Persistence, ModelSchema, Inheritance,
Integration, Validations, CounterCache, Write, AutosaveAssociation, Transactions,
TouchLater and NoTouching into those modules (`packages/activerecord/lib/base.ts`).
`BasicsTest > no anonymous modules`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/base_test.rb:119-121`) still sees 20
anonymous ancestors of `Photo` (`rbModName` null):

- base.ts literals whose module is a class module or has no module object:
  `Associations` (`association`, `isAssociationCached`, `associationInstanceGet/Set`),
  `PrimaryKey` (`toKey`), `EncryptableRecord` (`isEncryptedAttribute`, `encrypt`, ...),
  `Scoping` (`populateWithCurrentScopeAttributes`), the `attribute-methods.ts` functions that
  Rails defines in `AttributeMethods`, `AttributeMethods::BeforeTypeCast` and
  `AttributeMethods::Dirty` (`attributeForInspect`, `readAttributeBeforeTypeCast`,
  `isSavedChangeToAttribute`, ...), and `Serialization` / `Store`, which have no module
  object and are missing from the ancestors (base.rb:325-326).
- `SuperMethods` objects (`packages/activerecord/lib/core.ts`, `packages/activemodel/lib/validations.ts`,
  `dirty.ts`, `attributes.ts`) and `{ runValidationsBang }`.
- ActiveModel `API`'s `[included]` literal (`assignAttributes`, ...) and `Validations`' `{ validatesWith }`
  (`packages/activemodel/lib/api.ts`, `validations.ts`).
- One module holding only `ClassMethods`, included after `Marshalling::Methods`.

## Acceptance criteria

- [ ] Every module in `rbModAncestors(Photo)` answers a Ruby name through `rbModName`.
- [ ] `no anonymous modules` ported into `packages/activerecord/test/cases/base.test.ts` with its Rails name.
