---
title: "bin/vite dev serves the assets of an engine linked from outside the workspace"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12120
claim: "2026-12-31T15:29:45Z"
assignee: "engine-assets-resolve-by-load-path-in-production"
blocked-by: null
closed-reason: null
---

## Context

In Rails an engine's `app/assets` is served wherever the engine is installed: the paths come from the booted application
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:80`), and nothing has to be configured in the host.

In trails a running `bin/vite dev` serves files only in the workspace the application belongs to. `trailsPlugin` sets
`server.fs.allow` to `searchForWorkspaceRoot` (`packages/vite-plugin-trails/lib/plugin.ts:568`), so Vite refuses the
stylesheet of an engine linked from outside that workspace. The developer has to add the directory to `server.fs.allow` by
hand, as `packages/vite-plugin-trails/README.md` says since trails#12105.

The application already knows the directories: the `vite_trails.engine_assets` initializer
(`packages/vite-trails/lib/engine.ts`) puts them in `TRAILS_ENGINE_ASSETS`. The plugin reads that variable for the client
build only (`plugin.ts:565-567`), and a dev server started without booting the application does not have it.

Converged shape: the dev server allows the engines' asset directories itself, and the README's manual step is deleted.

## Acceptance criteria

- With `bin/vite dev` running, an application serves the stylesheet of an engine linked from outside its workspace with no
  `server.fs.allow` entry in `vite.config.ts`.
- The dev server allows the engines' asset directories, not the rest of each engine's package.
- The manual step is gone from `packages/vite-plugin-trails/README.md`.
- A test covers it and fails before the change.
