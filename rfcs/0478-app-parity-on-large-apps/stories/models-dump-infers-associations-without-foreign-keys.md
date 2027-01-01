---
title: "ar models:dump can infer associations from column names"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: [models-dump-reads-join-tables-and-polymorphic-pairs]
deps-rfc: []
est-loc: 70
priority: null
pr: trails#12165
claim: "2027-01-01T15:25:53Z"
assignee: "models-dump-infers-associations-without-foreign-keys"
blocked-by: null
closed-reason: null
---

## Context

Many Rails apps have few foreign keys in the database: an association needs none. For
`comments.author_id bigint not null` without a constraint, `ar models:dump` writes
nothing, although there is an `authors` table. In such an app the dump can miss about half
of the `belongsTo` associations that the names of the columns give away.

A guess can be wrong, so the header counts the guesses. The operator ruled on 2027-01-01 that
inference is the default and not a flag: `--infer`, which
`models-dump-reads-join-tables-and-polymorphic-pairs` added, is removed. The operator also ruled that
an inferred line carries no marker comment.

## Acceptance criteria

- [ ] `ar models:dump` also writes a `belongsTo` and its inverse for each `x_id` column
      with no foreign key whose name gives an existing table by Rails' convention.
- [ ] The column type has to match the type of that table's primary key. The same holds
      for the columns of an inferred join table.
- [ ] An `x_id` that is part of a polymorphic pair is not inferred from, even when its
      name gives a table: `comments.subject_id` with a `subjects` table gives only the
      polymorphic `belongsTo`. Neither is a column of an inferred join table.
- [ ] The header counts the inferred associations apart from those of foreign keys. The
      lines themselves carry no marker.
- [ ] The `--infer` flag is gone. The polymorphic pairs and join tables it gated are
      written by default.
- [ ] `x_id` columns that name no table are never guessed.
