---
title: "Readiness knows the columns of a structure.sql app"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: readiness
packages: [app-parity]
deps: [app-migration-schema-structure-sql]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12114
claim: "2026-12-31T12:59:46Z"
assignee: "app-parity-reads-rake-tasks"
blocked-by: null
closed-reason: null
---

## Context

`readiness` knows the attributes of a model from the tables of a parsed `schema.rb`
(`packages/app-parity/lib/app-compare.ts:494`). An app with `db/structure.sql` has none,
so `book.title` is `undefined Book.title`, an unknown method. On an app of any size these
fill the unknown list and hide the real entries. They also reach `plan gems`, which takes
a call it cannot resolve for the method of a gem with that name.

`app-migration-schema-structure-sql` (RFC 0394) writes the SQL parser. This story uses its
tables.

## Acceptance criteria

- [ ] The tables parsed from `structure.sql` reach readiness and `plan gems` as those of
      `schema.rb` do, for each database.
- [ ] `Book#title`, `title?`, `title=` and `title_changed?` resolve for a column that only
      `structure.sql` has.
- [ ] A table that the parser could not read is named in the report.
- [ ] A test covers one app with `structure.sql` and one with both kinds of dump.
