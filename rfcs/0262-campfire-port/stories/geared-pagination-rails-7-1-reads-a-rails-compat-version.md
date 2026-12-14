---
title: "geared-pagination-rails-7-1-reads-a-rails-compat-version"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11410
claim: "2026-12-13T21:46:04Z"
assignee: "campfire-script-and-performance-tests"
blocked-by: null
closed-reason: null
---

## Context

`GearedPagination.rails_7_1?` (`vendor/geared_pagination/v1.2.0/lib/geared_pagination.rb:5-7`) is `Rails.version >= "7.1.0" rescue false`. Its two callers pick between a pre-7.1 and a 7.1+ API: `page.rb` deprecates `next_number` with or without a `deprecator:`, and `engine.rb` registers `app.deprecators[:geared_pagination]` only on 7.1+.

`packages/geared-pagination/lib/geared-pagination.ts` (trails#11023) ports it as `isTrails71()` answering `true`, receipted `@missingRailsCall version`. A literal port reads `Trails.version()`, which is trails' own `0.1.0.alpha0.5` (`packages/trailties/lib/gem-version.ts`), so the comparison would answer `false` and select the pre-7.1 arm. That arm cannot run: `deprecate` in `packages/activesupport/lib/core-ext/module/deprecation.ts` raises `ArgumentError "missing keyword: :deprecator"`, as Rails 8's does.

trails exposes no "which Rails am I compatible with" version. Other ported gems that branch on `Rails.version` / `Rails::VERSION` will hit the same wall.

## Acceptance criteria

- Decide (operator) whether trailties exposes a Rails-compatibility version for ported gems to compare against, or whether a ported gem's Rails-version predicate is permanently constant.
- If a compat version exists, `isTrails71` compares against it as the gem does and the `@missingRailsCall version` receipt is deleted.
- If not, the receipt becomes `PERMANENT` and the rule is recorded in CLAUDE.md.
