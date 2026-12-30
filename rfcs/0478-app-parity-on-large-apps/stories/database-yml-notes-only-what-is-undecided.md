---
title: "database.yml notes name only what the report could not read"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

A database that `development` defines with literals, and `production` repeats inside
`<% if … %>` through `<<: *books`, prints `ERB decides migrations_paths of books`. The
README says that such a path is not counted, but it is: the value was read from
`development`. `isCertain` in `packages/app-parity/lib/databases.ts:53` drops the note for
the `database` key only.

## Acceptance criteria

- [ ] A key of a database that another environment gives as a literal gets no note.
- [ ] A key that no environment gives as a literal keeps its note.
- [ ] A test covers a database behind a conditional, with and without a literal definition
      elsewhere.
