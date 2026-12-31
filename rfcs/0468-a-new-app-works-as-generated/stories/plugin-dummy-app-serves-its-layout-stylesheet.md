---
title: "plugin-dummy-app-serves-its-layout-stylesheet"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12095
claim: "2026-12-30T23:18:33Z"
assignee: "plugin-dummy-app-serves-its-layout-stylesheet"
blocked-by: null
closed-reason: null
---

## Context

An application made without JavaScript now lists `@blazetrails/vite-trails`, `config/vite.json` and `RubyPlugin()`, so its layout's stylesheet is served (`AppBase#usingViteAssets`, `packages/trailties/lib/generators/app-base.ts`). A plugin is excluded there by `this.options.dummyPath === undefined`: `PluginGenerator#packageEntries` (`packages/trailties/lib/generators/trails/plugin/plugin-generator.ts`) lists only `@blazetrails/vite-plugin-trails`, and the dummy application gets no `config/vite.json`. So the stylesheet that a `--mountable` or `--full` plugin's dummy layout links answers 404.

In Rails the plugin's Gemfile gets propshaft from the same `asset_pipeline_gemfile_entry` (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/app_base.rb:299-306`, called from `vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/plugin/plugin_generator.rb`'s `gemfile_entries`), and the dummy application serves its stylesheet.

The dummy application has no `package.json` of its own, so check that `pnpm exec vite`, which `ViteAssets::Runner` runs in the dummy's root, finds the plugin's `node_modules/.bin/vite`.

## Acceptance criteria

- [ ] In a fresh `trails plugin new --mountable` plugin, the stylesheet that the dummy application's layout links is served in development as `text/css`.
- [ ] The `dummyPath` exclusion in `usingViteAssets` is deleted.
- [ ] A plugin made with `--skip-asset-pipeline` gets none of it.
