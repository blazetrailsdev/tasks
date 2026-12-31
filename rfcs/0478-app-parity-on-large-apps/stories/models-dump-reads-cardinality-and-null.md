---
title: "ar models:dump reads hasOne and optional from the schema"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: [models-dump-names-associations-in-camel-case]
deps-rfc: []
est-loc: 70
priority: null
pr: trails#12126
claim: "2026-12-31T17:00:26Z"
assignee: "correct-the-types-the-casts-with-many-callers-hide"
blocked-by: null
closed-reason: null
---

## Context

The schema says more than the dump uses:

- `create unique index on profiles (author_id)` means that an author has one profile. The
  dump writes `this.hasMany("profiles")`.
- `editor_id bigint references authors(id)` may be null. The dump writes
  `this.belongsTo("editor", …)`. In an app with `loadDefaults` 5.0 or later a `belongsTo`
  is required, so the model refuses rows that the database already holds.

`IntrospectedTable` (`packages/activerecord-cli/lib/model-codegen.ts:4`) carries neither
the indexes nor whether a column is nullable.

## Acceptance criteria

- [ ] A foreign key whose column has a unique index of its own gives `hasOne`, with a
      singular name. A partial index, or one over several columns, does not.
- [ ] A primary key that is also the foreign key gives `hasOne` too.
- [ ] A nullable foreign key gives `optional: true`.
- [ ] The parser of `db/schema.ts` reads `t.index`, `addIndex` and `null: false` for this.
- [ ] Tests cover each case.
