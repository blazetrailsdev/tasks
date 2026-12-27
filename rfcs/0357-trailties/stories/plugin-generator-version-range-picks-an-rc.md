---
title: "plugin-generator-version-range-picks-an-rc"
status: draft
updated: 2026-12-27
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails plugin new` writes the generated plugin's `@blazetrails` dependencies from
`PluginGenerator#trailsVersionSpecifier` (`packages/trailties/lib/generators/trails/plugin/plugin-generator.ts:632`), which answers
`>= <Trails.gemVersion()>`, as Rails does
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/plugin/plugin_generator.rb:445`). Two things differ on npm:

- `Trails.gemVersion()` prints a prerelease as `0.1.0.alpha0.19`, which is not a semver version.
  `AppBase#trailsVersionSpecifier` (`packages/trailties/lib/generators/app-base.ts:662`) rewrites it to `0.1.0-alpha0.19`; the
  plugin's override does not.
- npm ranks the release candidates published up to `0.1.0-alpha0.19`, such as `0.1.0-alpha0.19-rc.gb6cf8e7`, above that release and
  above every later alpha, so an npm `>=` range picks one. The development entries go through `simplifyPackageEntries`
  (`plugin-generator.ts:509`), which writes `*`, and `*` picks npm's `latest`.

A generated application had the same fault: it installed 65 packages at an rc and 44 at the previous alpha, and its install steps
aborted because two copies of `@blazetrails/activesupport` loaded. `generated-app-installs-rc-packages-over-the-release` made the
application generator write the exact version for a prerelease.

## Acceptance criteria

- A plugin that a published prerelease of `@blazetrails/trailties` generates installs every `@blazetrails` package at that version,
  with the existing rcs on npm.
- The specifiers in the generated `package.json` are valid npm ranges.
- A test covers the specifiers for a prerelease and for a release.
