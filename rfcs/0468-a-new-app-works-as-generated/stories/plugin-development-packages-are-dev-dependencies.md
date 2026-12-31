---
title: "plugin-development-packages-are-dev-dependencies"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12105
claim: "2026-12-31T02:20:00Z"
assignee: "engine-stylesheets-are-served-by-vite-trails"
blocked-by: null
closed-reason: null
---

## Context

A generated plugin lists its development-only packages under `dependencies`, so every application that installs the
published plugin installs them too. `PluginGenerator#packageEntries`
(`packages/trailties/lib/generators/trails/plugin/plugin-generator.ts`) returns the trails entries, the database
driver and the asset pipeline (`@blazetrails/vite-plugin-trails`, `@blazetrails/vite-trails`), and
`packages/trailties/lib/generators/trails/plugin/templates/package.json.tt:28` pushes all of them into
`dependencies`. `PluginGenerator#trailsPackages` also adds the database package (`@blazetrails/sqlite3`).

Rails puts `gemfile_entries` (web server, database, propshaft) only in the Gemfile
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/plugin/plugin_generator.rb:328-337`,
`plugin/templates/Gemfile.tt`), and the gemspec adds one dependency, `rails`
(`plugin/templates/%name%.gemspec.tt:27`), so a consumer never receives them.

`Bundler.require` loads `devDependencies` in development and test, so with a gemspec these entries can go there.
Under `--skip-gemspec` the manifest is private and stands for the Gemfile alone.

Raised in the review of trails#12095.

## Acceptance criteria

- [ ] Without `--skip-gemspec`, the database driver and the asset pipeline packages of a generated plugin are in `devDependencies`, and its `dependencies` hold what the gemspec's `rails` stands for.
- [ ] The dummy application still boots and serves its stylesheet, and `bin/trails test` passes, for `--mountable` and `--full` (the plugin section of `scripts/generated-app-smoke.sh`).
- [ ] `--dev` and `--skip-gemspec` plugins still install.
