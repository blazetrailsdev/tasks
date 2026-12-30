---
title: "ar models:dump reads join tables and polymorphic columns"
status: draft
updated: 2026-12-30
rfc: "0000-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: [models-dump-names-associations-in-camel-case]
deps-rfc: []
est-loc: 110
priority: null
pr: null
claim: null
assignee: null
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

- [ ] A table with no primary key whose only columns are two foreign keys, or two `_id`
      columns that each name a table, gives `hasAndBelongsToMany` on both models, with
      `joinTable` when the name is not Rails' default.
- [ ] A pair `x_type` and `x_id` gives `belongsTo("x", { polymorphic: true })`, with
      `optional: true` when the id is nullable. The other side is not guessed.
- [ ] A table with no primary key and other columns is still skipped. The note says that
      it has no primary key, and does not call it a view.
- [ ] Tests cover each case, and one joins through a dumped `hasAndBelongsToMany`.
