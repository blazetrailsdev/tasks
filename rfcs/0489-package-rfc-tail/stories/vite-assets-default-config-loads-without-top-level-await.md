---
title: "vite-assets-default-config-loads-without-top-level-await"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["vite-assets"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

`packages/vite-assets/lib/config.ts:287-289` sets `Config.DEFAULT_CONFIG` with a module-level `await Config.loadJson(new URL("../default.vite.json", import.meta.url).pathname)`. `CONFIGURABLE_WITH_ENV` (`:290-294`) and the option readers defined on `Config.prototype` (`:296` on) are computed from it, so they wait for it too.

The gem reads the file synchronously while the class body runs: `DEFAULT_CONFIG = load_json("#{__dir__}/../../default.vite.json").freeze` (`vendor/vite_ruby/v3.11.1/vite_ruby/lib/vite_ruby/config.rb:198`, `CONFIGURABLE_WITH_ENV` at `:204`).

The root import of `@blazetrails/vite-assets` and of `@blazetrails/vite-trails` reaches this `await`. A module that awaits inside an import cycle can deadlock the graph, which is what `vite-assets-cli-import-cycle-deadlocks-bin-vite` (trails#11404) fixed at one edge.

`scripts/test-deps/yaml-optional-dependency.test.ts` forbids a top-level `await` reachable from a package root. It read `src/` after the move to `lib/`, so it did not see this one. It now reads `lib/` and names this file in `TOP_LEVEL_AWAITS`.

A plain `import defaults from "../default.vite.json" with { type: "json" }` was not tried: the file is outside the package's `rootDir` (`lib`), and it ships at the package root as the gem ships it.

## Acceptance criteria

- `packages/vite-assets/lib/config.ts` holds no top-level `await`, and `Config.DEFAULT_CONFIG` and `Config.CONFIGURABLE_WITH_ENV` still hold the shipped `default.vite.json`'s values when they are first read.
- `TOP_LEVEL_AWAITS` in `scripts/test-deps/yaml-optional-dependency.test.ts` is deleted.
