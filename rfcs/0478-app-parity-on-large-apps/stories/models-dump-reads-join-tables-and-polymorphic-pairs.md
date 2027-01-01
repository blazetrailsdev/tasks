---
title: "ar models:dump reads join tables and polymorphic columns"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: [models-dump-reads-cardinality-and-null]
deps-rfc: []
est-loc: 130
priority: null
pr: trails#12153
claim: "2027-01-01T03:51:35Z"
assignee: "state-machines-audit-trail-types-its-association"
blocked-by: null
closed-reason: null
---

## Context

Two shapes that Rails apps use everywhere are lost:

- **Join tables.** `create_join_table` makes a table with no primary key. The dump leaves
  it out as `SKIPPED book_reviews_tags: no primary key (likely a view)`
  (`packages/activerecord-cli/lib/model-codegen.ts:101`), and its two foreign keys go with
  it.
- **Polymorphic columns.** `comments.subject_type` and `comments.subject_id` give nothing,
  so `Comment` is an empty class.

## Acceptance criteria

- [ ] A table with no primary key whose only columns are two foreign keys gives
      `hasAndBelongsToMany` on both models, with `joinTable` when the name is not Rails'
      default.
- [ ] `--infer` is added here, for the shapes that only column names show. Each line it
      adds ends in `// inferred from the column name`, and without the flag none is
      written.
- [ ] With `--infer`, a table with no primary key whose only columns are two `_id` columns
      that each name a table gives `hasAndBelongsToMany` too.
- [ ] With `--infer`, a pair `x_type` and `x_id` gives
      `belongsTo("x", { polymorphic: true })`, with `optional: true` when the id is
      nullable. The other side is not guessed.
- [ ] A table with no primary key and other columns is still skipped. The note says that
      it has no primary key, and does not call it a view.
- [ ] The package has one test schema, a `db/schema.ts`, with a unique foreign key, a
      nullable one, both kinds of join table and a polymorphic pair, and the expected
      associations of each table written beside it, with and without `--infer`. A test
      compares the dump with them.
- [ ] One test joins through a dumped `hasAndBelongsToMany`.
