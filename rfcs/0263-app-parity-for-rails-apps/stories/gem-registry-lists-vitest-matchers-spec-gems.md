---
title: "The gem registry lists the spec gems vitest-matchers ports"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11919
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

`scripts/gem-registry.mjs:55` builds `packages/app-parity/lib/gem-registry.json` from the `mirrors`
of each `package.json`. `packages/vitest-matchers/package.json` has no `mirrors`, though the
package ports two gems, which `LICENSES.md:184` and `LICENSES.md:186` list: `i18n-spec` 0.6.0
(`@blazetrails/vitest-matchers/i18n-spec`) and `state_machines-rspec` 0.6.0
(`@blazetrails/vitest-matchers/state-machines-rspec`).

Neither gem is in `gem-registry.json` or `gem-not-needed.json`, so `compareGems`
(`packages/app-parity/lib/deps.ts:142`) reports an app that has one in its `Gemfile.lock` as
having an unported gem, and as blocked if it is a direct dependency.

Adding `mirrors` is not enough. Both sources have `packages: []` in `vendor/sources.ts`, so the
generator falls back to the package's directory name and would write one `vitest-matchers` row.

## Acceptance criteria

- [ ] `gem-registry.json` has an `i18n-spec` row and a `state_machines-rspec` row, each naming
      `@blazetrails/vitest-matchers` and its version.
- [ ] The rows are generated, and `node scripts/gem-registry.mjs --check` passes.
