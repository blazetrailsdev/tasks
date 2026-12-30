---
title: "ar models:dump output is stable and says what it left out"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12083
claim: "2026-12-30T18:48:47Z"
assignee: "thor-class-macros-type-check-in-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

- The first line of the output holds the absolute path of the schema file and the time, to
  the millisecond (`packages/activerecord-cli/lib/bin/trails-models-dump.ts`,
  `sourceHint`). Each run changes a committed file, and the path of someone's home
  directory goes into the repository.
- Foreign keys of a skipped table, or to one, are dropped with no note. The header counts
  the foreign keys that are left, so the loss does not show.
- In an app that has only `db/structure.sql`, the command says that it found no schema
  file and suggests `ar db:schema:dump`. With `--schema db/structure.sql` it asks
  `is it a db/schema.ts?`. Neither says that SQL is not supported, or what to do.

## Acceptance criteria

- [ ] The header names the schema file relative to the working directory, and has no time.
      Two runs on one schema give the same bytes.
- [ ] Each foreign key that gives no association is listed with the reason, and the
      header's counts add up.
- [ ] When there is only `db/structure.sql`, the message says that the command reads
      `db/schema.ts`, and to load the SQL into a database and run `ar db:schema:dump`.
- [ ] The exit codes do not change.
