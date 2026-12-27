---
title: "Gems level: classify Gemfile.lock against packages and the unported-files register"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps:
  [
    app-migration-level-taxonomy-and-report,
    gem-dependency-map,
    app-migration-prebuilt-rails-manifests,
  ]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11924
claim: "2026-12-27T03:59:43Z"
assignee: "app-migration-gems-level"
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
      ported gem whose package's `parity:api` score (from the shipped
      package-summary data, `app-migration-prebuilt-rails-manifests`) is below
      100%, with the missing count.
- [ ] `UNPORTED_FILES` rows (deliberate exclusions, scoped by trails package not
      gem) never make a gem `partial`; they are listed as "excluded by design"
      in the gem's drilldown, matched through the gem's package.
- [ ] A gem with no package is `no port`. No tasks-repo data is shipped or
      read.
- [ ] The level's percentage counts direct dependencies only; transitive gems
      are in the drilldown.
- [ ] Config: `levels.gems.exclude` takes `{ gem, reason }` entries (shown as
      `not-needed`, counted as exclusions), and `levels.gems.localPackages` maps a gem
      to a local package directory (`app-migration-gem-parity-outside-monorepo`).
