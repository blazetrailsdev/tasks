---
title: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
status: ready
updated: 2026-12-02
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`no-unnecessary-type-assertion-returns-to-error-on-ts7-lint` needs a lint checker that agrees with the TS 7 compiler. `@typescript-eslint/typescript-estree` 8.74.0 ships an experimental tsgo backend (`parserOptions.projectService.EXPERIMENTAL_backend: "tsgo"`, `dist/parseSettings/createParseSettings.js` `resolveBackend`) that runs the checker from an optional peer `@typescript/native` (`npm:typescript@...`). Its `dist/native/checkNativeVersion.js` accepts only `>=7.1.0-dev.20261009.1 || >=7.1.0-beta <7.1.0-dev`. The root `package.json` pins the compiler at `7.1.0-dev.20260920.1`, older than that floor, and installs typescript-eslint 8.73.0.

The tsgo backend also refuses `projectService.allowDefaultProject` (`findUnsupportedNativeOption`), which the scoped `no-unnecessary-type-assertion` block in `eslint.config.mjs` uses for eight files.

## Acceptance criteria

- The root `typescript` pin is a 7.1 nightly at or after `7.1.0-dev.20261009.1`; `pnpm typecheck` and `pnpm build` pass.
- typescript-eslint is `>=8.74.0`, and `@typescript/native` is a devDependency aliased to the same nightly as `typescript`.
- The scoped `no-unnecessary-type-assertion` block runs on `EXPERIMENTAL_backend: "tsgo"`; the eight `allowDefaultProject` files are covered by a tsconfig or dropped from the block.
