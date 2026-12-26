---
title: "Extract the files a level's configured paths name"
status: in-progress
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11904
claim: "2026-12-26T21:58:27Z"
assignee: "app-migration-config-level"
blocked-by: null
closed-reason: null
---

## Context

`levels.<name>.paths` in `parity.config.ts` replaces a level's globs, but the
extractor never reads those globs. `packages/app-parity/lib/extract-ruby-app.rb`
always runs `Dir.glob("{app,lib,test}/**/*.rb")`, so a config such as
`models: { paths: ["packs/*/app/models/**"] }` or `other: { paths: ["engines/**"] }`
claims files that are never extracted. The level then reports `0/0 (n/a)` with no
warning, although the app has the files. `paths` only works today for files
already under `app/`, `lib/` or `test/`.

The test side has the same limit: `compareApp` in
`packages/app-parity/lib/app-compare.ts` and `AppVisitor` in the extractor both
decide "this is a test file" from the `test/` prefix, not from the level.

Found while shipping `app-migration-level-taxonomy-and-report` (trails#11868),
whose README documents the limit.

## Acceptance criteria

- [ ] The extractor also reads the `.rb` files the configured `paths` match
      outside `app/`, `lib/` and `test/`; with no `paths` configured, the files
      read are unchanged.
- [ ] Files outside the default directories that no configured glob matches are
      not extracted and do not land in `other`.
- [ ] A configured glob that matches no file in the Rails app is reported, not
      silently shown as `n/a`.
- [ ] A `test_*` / `test "…"` file reached through `levels.tests.paths` is
      compared as tests wherever it lives.
- [ ] A fixture test covers a level with `paths` outside the default directories,
      and the README's note on what is read is updated.
