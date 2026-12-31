---
title: "plugin-dummy-app-build-passes-its-type-check"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12105
claim: "2026-12-31T02:20:00Z"
assignee: "engine-stylesheets-are-served-by-vite-trails"
blocked-by: null
closed-reason: null
---

## Context

In a fresh `trails plugin new bukkits --mountable` (or `--full`) plugin, `cd test/dummy && bin/trails build` exits 1:

    config/boot.ts(3,8): error TS6059: File '.../bukkits/lib/bukkits.ts' is not under 'rootDir' '.../bukkits/test/dummy'.
    config/routes.ts(3,29): error TS6059: File '.../bukkits/lib/bukkits/engine.ts' is not under 'rootDir' '.../bukkits/test/dummy'.

The dummy application's `tsconfig.json` is the application template's, with `"rootDir": "."`
(`packages/trailties/lib/generators/trails/app/templates/tsconfig.json.tt`), but `config/boot.ts`
(`packages/trailties/lib/generators/trails/plugin/templates/trails/boot.ts.tt:3`) and, under `--mountable`,
`config/routes.ts` (`templates/trails/routes.ts.tt`) import the plugin's own `lib/`.

A controller generated in the dummy also gets a `test/controllers/*.test.ts` that imports `../test-helper.js`,
which `PluginBuilder#testDummyClean` removes (TS2882).

The views are compiled before the failure, so the server still renders; `bin/trails build --no-check` exits 0, which
is what the plugin section of `scripts/generated-app-smoke.sh` runs.

The build also writes `test/dummy/dist/`, which the plugin neither ignores in git
(`packages/trailties/lib/generators/trails/plugin/templates/gitignore.tt`) nor in ESLint: `eslint.config.js.tt`
ignores `dist/` at the plugin's root only, so `bin/eslint .` then reports `no-undef` errors in
`test/dummy/dist/config/*.js`.

## Acceptance criteria

- [ ] `bin/trails build` in the dummy application of a fresh `--mountable` and `--full` plugin exits 0.
- [ ] The plugin section of `scripts/generated-app-smoke.sh` runs `bin/trails build` without `--no-check`.
- [ ] After that build, `git status` lists no `test/dummy/dist/` file and `bin/eslint .` in the plugin passes.
