---
title: "ar models:dump can write one file per model"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord-cli]
deps: [models-dump-names-associations-in-camel-case]
deps-rfc: []
est-loc: 110
priority: null
pr: trails#12126
claim: "2026-12-31T17:00:26Z"
assignee: "correct-the-types-the-casts-with-many-callers-hide"
blocked-by: null
closed-reason: null
---

## Context

The dump is one module with every model. That does not grow into an app:
`ar generate:model` and `trails-parity scaffold` write `app/models/book-review.ts`, a
model gets methods of its own, and the header of the dump says not to edit it.

## Acceptance criteria

- [ ] `--out app/models/`, a directory, writes one file per model at the path
      `ar generate:model` uses.
- [ ] A file that exists is not changed, and is listed as skipped. `--force` overwrites
      it.
- [ ] Each file has only the imports it needs, and no `Do not edit` header: the files are
      a start, and belong to the app.
- [ ] `ar generate:manifest` finds each of them, and the models load and join.
- [ ] `--out models.ts` and standard output work as they do today.
- [ ] The README says when to use which command: `trails-parity scaffold` when there is a
      Rails app, since its models declare more than a schema can, and `ar models:dump`
      when there is only a database.
