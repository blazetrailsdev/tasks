---
title: "ar models:dump names associations in camelCase"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12083
claim: "2026-12-30T18:48:47Z"
assignee: "thor-class-macros-type-check-in-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

```sql
create table authors (id bigserial primary key, name text);
create table book_reviews (
  id bigserial primary key,
  author_id bigint not null references authors(id),
  editor_id bigint references authors(id)
);
```

`ar models:dump` writes

```ts
this.hasMany("book_reviews");
this.hasMany("editor_book_reviews", { className: "BookReview", foreignKey: "editor_id" });
```

An association is a code identifier in trails, so it is `bookReviews`: the canonical
models of activerecord and what `trails-parity scaffold` writes have no snake_case
association. A dumped model answers `author.book_reviews` and not `author.bookReviews`,
and does not match a model written by hand. `generateModels`
(`packages/activerecord-cli/lib/model-codegen.ts:78`) builds the names with `underscore`.

## Acceptance criteria

- [ ] Association names are camelCase. Table, column and foreign key names stay as the
      database has them.
- [ ] `className` and `foreignKey` are left out exactly when Rails' defaults for the
      camelCase name give the same class and column.
- [ ] A name that two foreign keys give is made unique in camelCase too:
      `editorBookReviews`.
- [ ] The associations load against a database, in a test that joins each one.
- [ ] The README shows the output.
