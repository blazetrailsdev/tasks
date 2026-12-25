---
title: "Lift parity:app into a publishable @blazetrails/app-parity package"
status: in-progress
updated: 2026-12-25
rfc: "0263-app-parity-for-rails-apps"
cluster: parity-app-core
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11856
claim: "2026-12-25T16:45:12Z"
assignee: "app-parity-package"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/app-compare/` (trails#10907, since moved from `scripts/parity/app-compare/`) is the only app-shaped parity tool. It is hard-wired to `APPS` (`writebook` → `vendor/writebook/v1.2.9`, `examples/electron-writebook`) and imports repo-internal helpers (`scripts/parity/conventions.ts`, `scripts/test-compare/compare.ts`, `extract-ts-core.ts`). A user cannot install it.

## Acceptance criteria

- [ ] New package `packages/app-parity` (`@blazetrails/app-parity`) holds the app-compare core, `extract-ruby-app.rb`, and the convention helpers it needs (`rubyFileToTs`, `rubyMethodToTs`, `snakeToCamel`, test `normalize`). The `scripts/` copies re-export from it, so there is one implementation.
- [ ] The app is described by a `parity.config.ts` (`defineParityConfig({ rails: { root }, port: { root }, surfaces })`) in the trails app, not by a repo constant. `rails.root` is any path on disk (a sibling checkout), not only `vendor/`.
- [ ] Bin `trails-parity` (and `trails parity` through the trailties command loader) runs `api` and `tests` against that config with today's output and `--json`.
- [ ] Ruby side needs only `ruby` ≥ 3.3 with `prism`; no Bundler install of the Rails app and no boot. A missing Ruby fails with one clear line.
- [ ] The package is public (`publishConfig.access: public`, `files` include the `.rb` extractor) and passes `scripts/package-publish-shape.test.ts`, so `release.yml`'s `pnpm -r publish` ships it with the lockstep version; the dry-run publish on the PR lists it.
- [ ] `pnpm parity:app writebook` output is byte-identical before and after.
