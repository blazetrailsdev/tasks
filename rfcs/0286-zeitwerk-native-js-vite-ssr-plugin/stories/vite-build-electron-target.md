---
title: "vite build targets Electron; electron-writebook builds through the plugin"
status: closed
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: build
packages: ["trailties"]
deps: ["vite-build-emits-a-node-server-entry"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: "2026-12-12T11:14:37Z"
assignee: "unconsulted-autoload-table-raises-for-every-entry"
blocked-by: null
closed-reason: 'FALSIFIED: the Electron main process needs nothing the node target lacks. It imports config/environment, and electron and native modules are external by default, so examples/electron-writebook builds with trailsPlugin({ target: "node", entry: "electron/main.ts" }) and no electron target is added (trails#11376).'
---

## Context

`examples/electron-writebook` builds with `trails build --no-check` and a
hand-written asset copy plus `vite build`
(`examples/electron-writebook/package.json:15-17`), and starts with
`electron .`. Its `config/environment.ts` carries the importer lines, and its
`tsconfig.json:38` is the only one that includes
`.trails/autoload/*/constants.generated.d.ts`.

Read `examples/electron-writebook/electron/` and its README before sizing
further: how the main process boots the application was not verified for this
RFC.

## Acceptance criteria

- [ ] The plugin's `electron` target emits a main-process entry that boots
      the application from the bundle, with native modules external.
- [ ] `examples/electron-writebook` builds with `vite build` and its
      `build:views` / `build:assets` scripts collapse to that.
- [ ] Its unit and system suites pass (`pnpm test`, `pnpm test:system`).
- [ ] If the example's main process turns out to need nothing the `node`
      target lacks, this story closes `FALSIFIED:` and the example moves to
      the `node` target under `vite-build-emits-a-node-server-entry`.
