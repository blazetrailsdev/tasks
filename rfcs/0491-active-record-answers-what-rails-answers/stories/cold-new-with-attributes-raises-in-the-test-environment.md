---
title: "A cold new Model(attributes) raises UnknownAttributeError in the test environment"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord", "trailties"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12224
claim: "2027-01-02T17:31:38Z"
assignee: "cold-new-with-attributes-raises-in-the-test-environment"
blocked-by: null
closed-reason: null
---

## Context

Found while closing trails#11991 (RFC 0468). With `TRAILS_ENV=test`, in a process
that has not read the `users` table yet, `new User({ name: "x" })` raises
`UnknownAttributeError: unknown attribute 'name' for User`. Reproduced in a
generated app: a script that boots it and POSTs to a `create` action written as
`this.user = new User(this._userParams())`.

- `packages/trailties/lib/trailties/active-record.ts`: the `toPrepare` block that
  warms the schema cache returns early on `Trails.env.isTest()`, so a test process
  starts cold. Development and production are warmed there
  (`cold-model-new-with-attributes-raises-unknown-attribute`, trails#8258, done).
- `packages/activerecord/lib/attribute-assignment.ts` `_assignAttributes`:
  trails#11991 loads the schema for a cold record, but only through
  `await record.setAttributes(...)`. The constructor and `assignAttributes` are
  synchronous, so they still raise.
- The same completion of a cold record (clear `_builtBeforeSchemaLoad`,
  `reverseMergeBang` the class's `_defaultAttributes()`) is now written three times:
  there, and in `save` and `saveBang` in `packages/activerecord/lib/transactions.ts`.

In Rails there is no cold record. `initialize` takes
`self.class._default_attributes.deep_dup`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/core.rb:474`), and that
reads `columns_hash`, which runs `load_schema`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb`)
synchronously, in every environment.

Converged shape: a booted app's records hold every column from `new`, in the test
environment too, so the cold-record arms have nothing left to do. The likely seat
is the boot-time warm: find out why it skips test (the schema may be loaded or
replaced after boot, by `maintainTestSchema`) and warm at the point the test schema
is final.

The operator ruled on 2026-10-08 that constructing a model over a cold schema raises
(`cold-schema-construction-raises-decide-the-error-and-its-scope`, blocked). This story
does not reopen that: it warms the test process so app code never meets a cold model.

## Acceptance criteria

- [ ] In a generated app under `TRAILS_ENV=test`, `new User({ name: "x" })` works as
      the first model access of the process, with a test that fails before the change.
- [ ] A scaffold-shaped `create` that passes its params to the constructor answers a
      first-request POST without `UnknownAttributeError` in that environment.
- [ ] The three copies of the cold-record completion are removed if no path can still
      reach them; any that stays has a test that reaches it.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`new Book({ name: "x" })` on a model whose schema has not loaded raises. The error is now `MissingAttributeError: can't write unknown attribute`, not the `UnknownAttributeError` quoted above. That probe cleared the schema cache itself; it did not boot a generated app. Raising on a cold model is the operator's ruling and stays: the fix is to warm the test process.
