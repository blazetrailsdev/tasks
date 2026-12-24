---
title: "ts-plugin-does-not-load-in-a-stock-tsserver"
status: done
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11786
claim: "2026-12-24T03:01:56Z"
assignee: "build-watch-survives-a-failed-boot-eager-load"
blocked-by: null
closed-reason: null
---

## Context

A stock TypeScript 5.9 `tsserver` does not load `@blazetrails/trails-tsc/ts-plugin`, the plugin a
generated application's and plugin's `tsconfig.json` name. Driven over stdio on trails#11766 with
`--allowLocalPluginLoads --pluginProbeLocations <app>`, there are two causes:

- `Failed to load module '@blazetrails/trails-tsc/ts-plugin'`: `Project.importServicePluginSync`
  resolves the name without reading `exports`. It looks for `ts-plugin/package.json`, `ts-plugin.js`
  and `ts-plugin/index.js` under the package root, and the package has `./ts-plugin` only in
  `exports` (`packages/trails-tsc/package.json`).
- `Skipped loading plugin … because it did not expose a proper factory function`: `require()` of the
  ES module `packages/trails-tsc/lib/lsp-plugin.ts` answers a namespace with `init` and `default`,
  and `Project.enableProxy` needs a function.

A CommonJS shim, `module.exports = require(".../dist/lsp-plugin.js").init`, loads, and the plugin
then types models and fixture accessors. `@blazetrails/activerecord-cli/ts-plugin`, which a
standalone Active Record project names, has the same package and module shape; it was not run.

## Acceptance criteria

- Both `ts-plugin` names load in a stock TypeScript 5 `tsserver` from an installed package, so the
  published `files` include whatever the resolution needs.
- A test starts `tsserver`, opens a model and gets a schema attribute's type through the plugin
  named in `tsconfig.json`, with no shim.
