---
title: "Rename @blazetrails/vite-server-trails to @blazetrails/vite-plugin-trails, per Vite's plugin convention"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["vite-trails", "trailties", "scripts"]
deps: ["vite-plugin-trails-package-promotes-trails-plugin"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11384
claim: "2026-12-12T19:16:05Z"
assignee: "vite-server-trails-is-renamed-vite-plugin-trails"
blocked-by: null
closed-reason: null
---

## Context

`vite-plugin-trails-package-promotes-trails-plugin` (trails#11337) created
`packages/vite-server-trails`, published as `@blazetrails/vite-server-trails`
(`packages/vite-server-trails/package.json:2`, `0.1.0-alpha0.10`). RFC open
question 4 was re-ruled on 2026-12-11: the package is
`@blazetrails/vite-plugin-trails`, following Vite's convention for Vite-only
plugins (<https://vite.dev/guide/api-plugin>). References today include
`tsconfig.json`, `vitest.config.ts`, `eslint.config.mjs`,
`.github/workflows/ci.yml`, `scripts/tsconfig.json`, `papers.lock.json`,
`packages/trailties/lib/generators/app-base.ts`,
`packages/trailties/test/production-boot.trails.test.ts`,
`packages/ruby-compat/lib/load.ts`, `packages/website/src/lib/api-frameworks.ts`
and the examples' `package.json`/`vite.config.ts`.

## Acceptance criteria

- [ ] The directory is `packages/vite-plugin-trails` and the package name is
      `@blazetrails/vite-plugin-trails`; every reference above is updated and
      `rg vite-server-trails` finds only the changelog/deprecation note.
- [ ] `package.json` `keywords` includes `vite-plugin`.
- [ ] The package README has a section explaining why it is a Vite-only
      plugin (it uses `configureServer`, the module runner, `hotUpdate` and
      environments, which Rollup/Rolldown lack).
- [ ] The generator writes the new name into `package.json` and
      `vite.config.ts`; generator tests assert it.
- [ ] The published `@blazetrails/vite-server-trails` is deprecated on npm
      with a message pointing at the new name (operator runs `npm deprecate`
      if CI cannot).
- [ ] The Rack bridge in `lib/plugin.ts`' `configureServer` (mounting the app
      as middleware and forwarding upgrades past `vite-hmr`/`vite-ping`)
      moves to `lib/rack.ts`, which imports nothing from trailties,
      trails-tsc or `./autoload.js` and is not exported from the package.
      Behaviour is unchanged and the existing tests pass (RFC § "Alternatives
      considered", the general Rack plugin).
- [ ] The guard fixture, vitest project, CI matrix and ESLint boundary pass
      under the new name.
