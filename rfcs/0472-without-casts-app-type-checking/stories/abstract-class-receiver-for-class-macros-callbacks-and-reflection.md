---
title: "abstract-class-receiver-for-class-macros-callbacks-and-reflection"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12023
claim: "2026-12-29T15:05:05Z"
assignee: "abstract-class-receiver-for-class-macros-callbacks-and-reflection"
blocked-by: null
closed-reason: null
---

## Context

`abstract-class-receiver-for-remaining-base-statics` gave the `Querying` delegators, finders,
calculations, scoping readers, schema readers and part of connection handling an `AbstractModel`
receiver (`packages/activerecord/lib/base.ts`). The class macros, some connection helpers and the
helpers under them did not fit in that PR's 1000 LOC. They still type their receiver as `this: typeof Base` or `T extends typeof Base`, so
inside `abstract class ApplicationRecord extends Base { static { … } }` these calls are rejected.
The list groups what is left; this command, run at the root of trails, finds every receiver, the
statics that stay concrete included. It misses a helper that takes the class as a parameter, such as
`stiName(modelClass)`:

```bash
grep -rnE 'this: typeof Base|(T|K) extends typeof Base' packages/activerecord/lib
```

- `belongsTo`, `hasOne`, `hasMany`, `hasAndBelongsToMany` (`associations.ts:84-150`)
- `beforeSave` and the other model callbacks (`callbacks.ts`); `beforeCommit`, `afterCommit`,
  `afterRollback`, `setCallback`, `afterSaveCommit`, `afterCreateCommit`,
  `afterUpdateCommit`, `afterDestroyCommit`, `withPoolTransactionIsolationLevel`,
  `poolTransactionIsolationLevel` (`transactions.ts`)
- `encrypts` and its helpers (`encryption/encryptable-record.ts`)
- `enum` (`enum.ts`), `store` (`store.ts`), `composedOf` (`aggregations.ts`), `delegatedType`,
  `acceptsNestedAttributesFor`, `attrReadonly`, `hasSecureToken`
- in `connection-handling.ts`: `connectedToMany`, `connectedToAllShards`, `whilePreventingWrites`,
  `clearQueryCachesForCurrentThread`, `releaseConnection`, `connectionDbConfig`, `retrieveConnection`,
  `connection`, `removeConnection`, `schemaCache`, `clearCacheBang`, `isSharded`
- `cache` and `uncached` (`query-cache.ts`), and the internals `stiName`, `polymorphicName`,
  `computeType`, `subclassFromAttributes` (`inheritance.ts`), `typeCaster` and
  `currentPreventingWrites` (`core.ts`), and `_insertRecord`, `_updateRecord` and `_deleteRecord`
  (`persistence.ts`)
- the reflection readers (`reflection.ts`, `ClassMethods`), the counter-cache methods and
  `lookupAncestors`

Rails runs every one of them on an abstract class. `belongs_to`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations.rb`) only adds a reflection to
the class. Only `new` and what reaches it raise
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/inheritance.rb:56-78`). `authenticate_by` is one
of those: when no record is found it runs `new(passwords)`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/secure_password.rb`).

The change is mechanical: swap the bound for `AbstractModel` and let `pnpm typecheck` name the
bodies that pass `this` to a `typeof Base` parameter. Leave the constructing statics named in the first
criterion out of the swap. A trial run over the whole package showed the swap type-checks everywhere but
`build`, `create` and `createBang`; it predates the decision to keep the other constructing statics
concrete, so its result is not the target. The places that needed more than the
swap were `Builder.build(this, …)` in `associations.ts`, `reflectionClassFor`'s `activeRecord`
parameter, the `EnumMethods` class, and `lookupAncestors`, whose return type must stay
`Array<typeof Base>` to match `Model`.

## Acceptance criteria

- [ ] Every static on `Base` that does not construct accepts an abstract class. These construct and stay
      concrete: `build`, `create`, `createBang`, `findOrCreateBy`, `findOrCreateByBang`,
      `findOrInitializeBy`, `createOrFindBy`, `createOrFindByBang`, `firstOrCreate`,
      `firstOrCreateBang`, `firstOrInitialize`, `authenticateBy`.
- [ ] `dx-tests/abstract-class.test-d.ts` calls `belongsTo`, `beforeSave`, `afterCommit`, `enum` and
      `reflectOnAssociation` on the abstract class, the macros from its static block.
