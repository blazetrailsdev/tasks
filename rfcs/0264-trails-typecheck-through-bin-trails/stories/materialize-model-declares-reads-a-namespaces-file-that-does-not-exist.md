---
title: "materialize-model-declares: the script exits on a hard-coded test/models/namespaces.ts that does not exist"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Context

Found while working trails#11017.

`packages/activerecord/scripts/materialize-model-declares.ts` cannot run.
`buildModelAssociationLookup` (line 70) reads
`path.join(MODELS_DIR, "namespaces.ts")` unconditionally, and
`packages/activerecord/test/models/namespaces.ts` does not exist, so the script
exits with `ENOENT` before it reaches any target, with or without arguments.
Rails has no `test/models/namespaces.rb` either; the namespaced test models live
under `vendor/rails/v8.0.5.2/activerecord/test/models/` in their own files
(`admin.rb`, `admin/user.rb`, `cake_designer.rb`, …).

trails#11017 changed `collectModelClassNodes` in that script to root at the
binding imported as `Base` from activerecord (`isActiveRecordBaseSpecifier`).
That change was typechecked but never executed, because of this failure.

## Acceptance criteria

- The script runs: the hard-coded `namespaces.ts` read is removed, or replaced
  by the files that hold the namespaced models.
- Running it over `test/models/` leaves the tree unchanged (or the drift it
  shows is committed), which also exercises trails#11017's by-import root.
