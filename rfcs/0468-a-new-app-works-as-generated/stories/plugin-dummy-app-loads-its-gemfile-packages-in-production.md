---
title: "A plugin's dummy application loads its database adapter and vite-trails in production"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12120
claim: "2026-12-31T15:29:45Z"
assignee: "engine-assets-resolve-by-load-path-in-production"
blocked-by: null
closed-reason: null
---

## Context

Rails lists a plugin's database driver and asset pipeline in the default group of its Gemfile
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/plugin/plugin_generator.rb:327-337`,
`.../plugin/templates/Gemfile.tt`), so `Bundler.require(*Rails.groups)` loads them in the dummy application in every
environment, production included. They are not in the gemspec, so an application that installs the plugin does not get them.

Since trails#12105 a generated plugin's `package.json` lists them in `devDependencies`
(`packages/trailties/lib/generators/trails/plugin/templates/package.json.tt`), which keeps them out of the installing
application. But `Bundler.require` (`packages/ruby-compat/lib/bundler.ts:61`) reads `devDependencies` only for the
`development` and `test` groups. A dummy application booted with `TRAILS_ENV=production` therefore loads neither its database
adapter nor `@blazetrails/vite-trails`.

Converged shape: the packages stay out of the plugin's published `dependencies`, and `Bundler.require` loads them in the
`default` group when the plugin's own `package.json` is the Gemfile. An ordinary application's `devDependencies` must stay out
of production.

## Acceptance criteria

- The dummy application of a `--mountable` plugin boots with `TRAILS_ENV=production` with its database adapter and
  `vite-trails` loaded.
- An application that installs the published plugin still gets neither package from it.
- `Bundler.require("default", "production")` in an ordinary application still loads nothing from `devDependencies`.
- A test covers the production boot and fails before the change.
