---
title: "generated-plugin-package-json-omits-active-storage"
status: in-progress
updated: 2026-12-31
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12095
claim: "2026-12-31T00:18:24Z"
assignee: "generated-plugin-package-json-omits-active-storage"
blocked-by: null
closed-reason: null
---

## Context

A mountable plugin from the published `@blazetrails/trailties@0.1.0-alpha0.21`
(`trails plugin new bukkits --mountable`) does not boot once its own
`package.json` dependencies are installed: `bin/trails db:migrate` and
`bin/trails test` stop with `undefined method 'activeStorage' for an instance of
Configuration`.

The dummy app's `config/environments/development.ts` sets
`this.config.activeStorage.service`
(`packages/trailties/lib/generators/trails/app/templates/config/environments/development.ts.tt:39`),
but the generated `package.json` lists only the packages of `trailsPackages()`
(`packages/trailties/lib/generators/trails/plugin/templates/package.json.tt:20-22`),
and `@blazetrails/activestorage` is not among them. Adding
`@blazetrails/trails` to the plugin makes it boot, and its scaffold tests pass
(8 runs, 0 failures).

Rails' gemspec depends on the one `rails` gem, which brings in every framework
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/plugin/templates/%name%.gemspec.tt`).

Our tests do not see this: `linkFrameworkPackages`
(`packages/trailties/test/generators/generators-test-helper.ts:134`) links every
dependency of `@blazetrails/trails` whatever the plugin lists.

`plugin-generator-version-range-picks-an-rc` covers the invalid npm range in the
same file, which has to be edited by hand before the install succeeds.

## Acceptance criteria

- [ ] A plugin whose `node_modules` holds only what its `package.json` lists boots
      its dummy app, for `--mountable` and `--full`.
- [ ] A test fails when a framework the dummy app configures is missing from the
      plugin's dependencies.
