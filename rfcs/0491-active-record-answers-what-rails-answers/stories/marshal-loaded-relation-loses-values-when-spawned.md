---
title: "A relation loaded by Marshal keeps its values when it is chained"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord", "ruby-compat"]
deps:
  - marshal-dumps-a-string-subclass-with-its-text
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`Marshal.load` revives a relation's `@values` as a ruby-compat `Hash`
(`hashNewWithSize`, `packages/ruby-compat/lib/marshal.ts:1216`), since a dump
without `markPlainObjects` does not mark a plain object. `Relation` then copies
it with an object spread, which reads no entry of a `Hash`:

- `Relation#initializeCopy`, `this._values = { ...this._values }`
  (`packages/activerecord/lib/relation.ts:1873`)
- `Relation#values` (`relation.ts:1705`) and `valuesForQueries` (`relation.ts:1710`)
- the setter in the generated value accessors, `this._values[name] = value`
  (`packages/activerecord/lib/relation/query-methods.ts`, `QueryMethods`'s `included`)

So a loaded relation runs its own query correctly, but anything spawned from it
silently loses every value:

```ts
const r = Marshal.load(Marshal.dump(Topic.where({ approved: true })));
r.toSql(); // ... WHERE "topics"."approved" = 1
r.order("id").toSql(); // SELECT "topics".* FROM "topics" ORDER BY ... (no WHERE)
```

Rails' `initialize_copy` is `@values = @values.dup`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:97-100`),
which keeps every entry.

## Acceptance criteria

- `Marshal.load(Marshal.dump(relation)).order("id")` keeps the `where`, and a
  value set on a loaded relation reads back.
- `test/cases/relation/marshal.trails.test.ts` covers both and fails without the fix.
- If the loaded `_values` becomes a plain object, the value accessors' `Hash`
  arm (`fetch`) in `query-methods.ts` is removed with it.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`.order("id")` on a loaded relation still drops its `WHERE`, so it answers every row.
