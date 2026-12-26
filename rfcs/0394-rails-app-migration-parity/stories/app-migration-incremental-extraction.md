---
title: "Incremental, content-hash-keyed app extraction"
status: in-progress
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: app-tooling
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11882
claim: "2026-12-26T10:44:34Z"
assignee: "app-migration-controllers-level"
blocked-by: null
closed-reason: null
---

## Context

`app-compare.ts` shells out to `extract-ruby-app.rb` over the whole app on
every run. `packages/parity/lib/shared-cache.ts` already provides content keys
(`contentFingerprint` `:82`, `fileHash` `:95`) for the gem gates; RFC 0392
(`parity-perf-cache-and-scope`) extends that cache.

## Acceptance criteria

- [ ] Ruby- and TS-side extraction is cached per file, keyed by content hash and
      extractor version.
- [ ] A run with no changes re-parses zero files; a one-file change re-parses
      one file.
- [ ] Works without the git common dir (an outside user's app), falling back to
      a cache directory in the app.
