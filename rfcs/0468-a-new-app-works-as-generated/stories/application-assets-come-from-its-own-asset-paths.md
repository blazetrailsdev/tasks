---
title: "The application's assets come from its own app/assets paths, as an engine's do"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12134
claim: "2026-12-31T21:51:35Z"
assignee: "application-assets-come-from-its-own-asset-paths"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12120; older than that PR. In Rails the application is an engine, and its asset directories come
from the same path entry as any engine's: `paths.add "app/assets", glob: "*"`
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:80`).
An asset pipeline gem (not vendored here) takes each engine's directories from that entry, the application's included;
`Rails::Paths::Path#existent_directories` (`vendor/rails/v8.1.4.1/railties/lib/rails/paths.rb:231`) is the reader for it.

The `vite_trails.engine_assets` initializer (`packages/vite-trails/lib/engine.ts:55-74`) reads
`engine.paths().get("app/assets")` for every engine, but gives the application a fixed `<root>/app/assets` (`mainApp`,
lines 57 and 64-65). An application that moves its asset directory, or adds one to
`config.paths()`'s `"app/assets"`, has it ignored in development and in production.

Converged shape: the application takes the same arm as an engine, its own `paths().get("app/assets")`, in its
`railtiesOrder` position, and `mainApp` is deleted. `trailsPlugin`'s fallback for a build with no booted application
(`loadPaths`, `packages/vite-plugin-trails/lib/plugin.ts:128-131`) can only know `app/assets`; check which commands
still reach it.

## Acceptance criteria

- An application that sets its `"app/assets"` path to another directory has a file there served in development and
  digested in production.
- An application that adds a second directory to `"app/assets"` has both served, the first one winning for the same logical
  name.
- `vite_trails.engine_assets` has no separate arm for the application.
- Tests in `packages/vite-trails/test/assets.trails.test.ts` cover both and fail before the change.
