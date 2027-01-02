---
title: "insertAll and updateAll await an async coder's load"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

A `serialize` coder whose `load` is async (`ActionText::Content`, any coder that declares `loadsAsync` or an `async load`) casts to a promise. The PR for RFC 0469 made `save` / `saveBang` / `_createRecord` / `_updateRecord` await that load before they write (`loadSerializedAttributes`, `packages/activerecord/lib/type/serialized.ts`), so `create` no longer binds `undefined`.

The bulk writers do not go through a record and still have the gap:

- `InsertAll::Builder#valuesList` (`packages/activerecord/lib/insert-all.ts:522`) is `SerializeCastValue.serialize(type, type.cast(value))`. With an async coder, `type.cast(value)` is a pending promise, and the serialized value is that of the promise.
- `Relation#_substituteValues` (`packages/activerecord/lib/relation.ts:1950-1951`) makes the same cast for `updateAll` when it is given a hash.

Rails casts in line in both: `values_list` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/insert_all.rb:237-252`, the cast at `:247`) and `update_all` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb`, `_substitute_values`, `:1409-1420`).

Both callers are async already, so the load can be awaited before the synchronous builder runs.

## Acceptance criteria

- [ ] `insertAll`, `upsertAll` and `insertAllBang` with a value for a column whose coder loads asynchronously store what `create` stores for the same value.
- [ ] `updateAll({ column: value })` does the same.
- [ ] A trails test covers each, on a canonical table, and fails on the current code.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

With a coder whose `load` is async, `insertAll` and `updateAll` both store `D:undefined`.
