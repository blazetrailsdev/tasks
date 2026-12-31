---
title: "Production resolves engine assets by load path, not by the text app/assets"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12120
claim: "2026-12-31T15:29:45Z"
assignee: "engine-assets-resolve-by-load-path-in-production"
blocked-by: null
closed-reason: null
---

## Context

trails#12105 serves the `app/assets` of every engine through Vite. In production three cases still differ from Rails,
where each engine's `paths["app/assets"]` is one ordered list of load paths
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:80`) and `config.railties_order` decides whose asset wins
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine.rb:340-347`):

- **An engine that moves its assets** (`paths()` `app/assets` set to another directory) is served in development only.
  `Assets.loadDigestedPaths` recognizes engine files in the manifest by the text `/app/assets/`
  (`packages/vite-trails/lib/assets.ts:11`, `:56`), because a compiled application runs from `dist/` and the engine's
  absolute path no longer matches the one the build saw.
- **The same logical name in different directories.** With `images/mark.svg` in an engine and `icons/mark.svg` in the
  application, both are `mark.svg`. The application's always wins in production, even when `config.railtiesOrder` puts
  the engine first: `engineAssets()` (`packages/vite-plugin-trails/lib/plugin.ts:117`) removes duplicates by
  `directory/name`, and `loadDigestedPaths` removes the directory afterwards, engine files first.
- **An `.html` file in an engine's `app/assets`** is not built. `vite-plugin-ruby` counts `html` as an entrypoint type
  and leaves it out of the asset manifest.

Converged shape: the build and the lookup share one ordered list of load paths, keyed by logical name, and the lookup does
not infer the owner of a file from its path. One way is for `trailsPlugin` to record the logical name of each file it adds.

## Acceptance criteria

- An engine whose `paths()` name another assets directory has its stylesheet served, digested, by a compiled
  application in production.
- With the same logical name in different directories, development and production serve the same file, the one
  `config.railtiesOrder` puts first, in both orders.
- An `.html` file in an engine's `app/assets` has a digested URL in production, as any other asset has.
- Tests in `packages/vite-trails/test/assets.trails.test.ts` cover each case and fail before the change.
