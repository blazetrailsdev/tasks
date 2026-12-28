---
title: "serialized-create-with-async-coder-binds-undefined"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

`Model.create({ content })` on a model whose `serialize` coder has an async `load`
binds `undefined` for the serialized column: the text protocol writes NULL
silently, and MySQL prepared statements reject the bind ("Bind parameters must not
contain undefined"). Rails serializes synchronously on create:
`Serialized#serialize` is `super coder.dump(value)`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/type/serialized.rb:26-31`).

Surfaced on trails#11244, where the setup of
`packages/activerecord/test/cases/serialized-attribute.trails.test.ts`
("loads an async coder's value on a model whose attribute types changed after a
load") was moved to the file's `loadSerializedAttributes` + `saveBang` pattern to
get the MariaDB prepared-statements lane green.

Repro: `await AsyncCoderTopic.create({ content: new Loaded("x") })` with that
file's `AsyncCoder`, then read `content` back from the row: it is NULL.

## Acceptance criteria

- `create` / `save` with an async-load coder writes `coder.dump(value)` for an
  assigned value, as `serialized.rb:26-31` does, on every adapter and both MySQL
  protocols.
- A test that runs on the default lanes asserts the stored value after `create`.
