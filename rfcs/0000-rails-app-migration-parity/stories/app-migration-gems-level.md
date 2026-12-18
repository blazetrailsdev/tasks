---
title: "Gems level: classify Gemfile.lock against packages and the unported-files register"
status: draft
updated: 2026-12-18
rfc: "0000-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report, gem-dependency-map]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0263 `gem-dependency-map` classifies gems as `ported` / `framework` /
`not-needed` / `unported` from package `mirrors`. A partially ported gem is
tracked in the unported-files register
(`packages/parity/lib/unported-files/index.ts:20`, `UNPORTED_FILES`), which the
map does not read.

## Acceptance criteria

- [ ] The `gems` level uses the 0263 classification and adds `partial` for a
      ported gem with rows in `UNPORTED_FILES`, listing those files.
- [ ] A gem with no package and no planned port is `no port`, with the tasks
      story id when one exists.
- [ ] The level's percentage counts direct dependencies only; transitive gems
      are in the drilldown.
