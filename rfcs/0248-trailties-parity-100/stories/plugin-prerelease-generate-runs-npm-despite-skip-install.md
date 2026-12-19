---
title: "plugin new --edge/--main runs npm despite --skip-install"
status: in-progress
updated: 2026-12-19
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11575
claim: "2026-12-19T16:05:58Z"
assignee: "plugin-prerelease-generate-runs-npm-despite-skip-install"
blocked-by: null
closed-reason: null
---

## Context

Found on trails#11143. `trails plugin new <root> --edge --skip-install` (and `--main`) runs npm anyway: from
`PluginGeneratorTest`, `t.runGenerator([root, "--edge", "--skip-install"])` logs
`npm error code EUNSUPPORTEDPROTOCOL Unsupported URL Type "workspace:"` and does not finish in 60s.
Rails' `bundle install` is guarded by `bundle_install?` (`!(options[:skip_bundle] || options[:pretend])`,
`vendor/rails/v8.0.5.2/railties/lib/rails/generators/app_base.rb`), and `target_rails_prerelease` returns
unless `rails_prerelease? && bundle_install?`. trails' `isInstall` (`packages/trailties/lib/generators/app-base.ts:849`)
and `targetTrailsPrerelease` (`:858`) look equivalent, so some other step on the prerelease path shells out to npm.
The dummy app gets `skipInstall: true` (`plugin-generator.ts` `generateTestDummy`) but inherits `main`, because
`DUMMY_IGNORE_OPTIONS` (`plugin_generator.rb:120`) predates `--main`.

## Acceptance criteria

- [ ] Trace the npm invocation and guard it the way Rails guards its `bundle` call.
- [ ] `plugin-generator.trails.test.ts`'s `--edge` test runs the generator and asserts the rendered `package.json`, instead of calling `packageEntries()`.
