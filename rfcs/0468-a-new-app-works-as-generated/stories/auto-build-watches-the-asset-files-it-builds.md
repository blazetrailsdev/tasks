---
title: "An auto-build watches exactly the asset files it builds"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12134
claim: "2026-12-31T21:51:35Z"
assignee: "application-assets-come-from-its-own-asset-paths"
blocked-by: null
closed-reason: null
---

## Context

Follow-up of trails#12120. In Rails, an asset is found wherever its load path reaches, a symlink included, and nothing is
rebuilt from a stale copy: the load paths are the engine's `paths["app/assets"]`
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:80`).

`trailsPlugin` builds every file under each load path and follows every symlink (`filesIn`,
`packages/vite-plugin-trails/lib/plugin.ts`). An auto-build decides whether to run from
`EngineAssets.watchedPaths` (`packages/vite-trails/lib/config.ts:41`), which hands `Builder#watchedFilesDigest`
(`packages/vite-assets/lib/builder.ts`, a port of vite_ruby's `builder.rb`) the pattern `**{,/*/**}/*`. The two differ:

- The pattern crosses one symlink. Editing a file behind a link inside a linked directory leaves the digest unchanged, so
  the old file is served.
- It lists a nested file more than once (`a/i/p/q/f.svg` four times; MRI's `Dir.glob` lists it twice), so the digest stats
  each copy, and hashes each on a first run.

Converged shape: the watched files under a load path are the files the build takes from it, each once. Keep the ported
`watchedFilesDigest` as it is; the override in `packages/vite-trails/lib/config.ts` is the place to change.

## Acceptance criteria

- Editing a file behind a symlink that is itself inside a linked asset directory makes an auto-build run and serve the new
  content.
- Each file under a load path is counted once in the digest.
- `packages/vite-assets/lib/builder.ts` keeps the body of vite_ruby's `builder.rb`.
- A test in `packages/vite-trails/test/assets.trails.test.ts` covers the nested link and fails before the change.
