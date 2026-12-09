---
title: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
status: blocked
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-09T14:38:11Z"
assignee: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
blocked-by: "upstream: the tsgo project service (typescript 7.1.1-rc and 7.2.0-dev.20261209.1) panics for any file whose nearest tsconfig.json does not include it, which is 5067 of 10090 .ts files here (every packages/*/test); see the story's Findings. The eslint bump and the default-project tsconfig coverage landed ahead of it."
closed-reason: null
---

## Context

`no-unnecessary-type-assertion-returns-to-error-on-ts7-lint` needs a lint checker that agrees with the TS 7 compiler. `@typescript-eslint/typescript-estree` 8.74.0 ships an experimental tsgo backend (`parserOptions.projectService.EXPERIMENTAL_backend: "tsgo"`, `dist/parseSettings/createParseSettings.js` `resolveBackend`) that runs the checker from an optional peer `@typescript/native` (`npm:typescript@...`). Its `dist/native/checkNativeVersion.js` accepts only `>=7.1.0-dev.20261009.1 || >=7.1.0-beta <7.1.0-dev`. The root `package.json` pins the compiler at `7.1.0-dev.20260920.1`, older than that floor, and installs typescript-eslint 8.73.0.

The tsgo backend also refuses `projectService.allowDefaultProject` (`findUnsupportedNativeOption`), which the scoped `no-unnecessary-type-assertion` block in `eslint.config.mjs` uses for eight files.

## Acceptance criteria

- The root `typescript` pin is a 7.1 nightly at or after `7.1.0-dev.20261009.1`; `pnpm typecheck` and `pnpm build` pass.
- typescript-eslint is `>=8.74.0`, and `@typescript/native` is a devDependency aliased to the same nightly as `typescript`.
- The scoped `no-unnecessary-type-assertion` block runs on `EXPERIMENTAL_backend: "tsgo"`; the eight `allowDefaultProject` files are covered by a tsconfig or dropped from the block.

## Findings (2026-12-09)

Landed ahead of the backend switch: typescript-eslint is `^8.75.0`; the root pin `7.1.1-rc` already satisfies `checkNativeVersion.js`'s range (`>=7.1.0-dev.20261009.1 || >=7.1.0-beta <7.1.0-dev`); and seven of the eight `allowDefaultProject` files are each in a tsconfig project (`packages/activerecord/tsconfig.scripts.json`, `scripts/tsconfig.json` for the two root vitest configs, the ruby-compat / actionview / trailties `tsconfig.test.json` includes). `packages/website/docs/.vitepress/config.ts` stays on the default project: with `allowDefaultProject` empty, typescript-eslint 8.75's `useSingleRunProgramForProjectService` parses files under a reference-less tsconfig from a single-run Program, and that path throws `Unable to parse the specified 'tsconfig' file` on `packages/website/tsconfig.json`, whose `extends` target `.svelte-kit/tsconfig.json` is generated. The tsgo backend refuses the option, so the switch also has to cover that file and give the website a tsconfig that parses without `svelte-kit sync`.

The backend switch itself is blocked upstream. With `@typescript/native` aliased to `npm:typescript@7.1.1-rc` and `EXPERIMENTAL_backend: "tsgo"`, the tsgo project service panics (Go nil-pointer dereference in `project/dirty.(*SyncMapEntry).ChangeIf`, reached from `configFileRegistryBuilder.acquireConfigForFile` under `findOrCreateDefaultConfiguredProjectWorker`) for any file whose nearest `tsconfig.json` has a non-empty file list that does not contain it. ESLint then reports `Parsing error: Failed to start the tsgo project service: Unexpected EOF while reading from child process`. `7.2.0-dev.20261209.1` panics the same way.

Minimal repro, through `@typescript/native/sync`'s `API#createSnapshot({ openFiles: [file] })`: `pkg/tsconfig.json` with `include: ["lib"]`, and `pkg/test/b.ts` opened. It panics with or without a root `tsconfig.json`, and with or without a `pkg/tsconfig.test.json` that includes `test` and is referenced from the root. It resolves when the nearest `tsconfig.json` contains the file, or is solution-style (`files: []`) and references a project that does.

5067 of the repo's 10090 tracked `.ts` files are in that shape: every `packages/*/test/**` (57 packages, each in `tsconfig.test.json` beside a `tsconfig.json` that includes only `lib`), 55 `parity.config.ts`, 19 `parity/` directories. So the switch needs either an upstream fix, or a layout change no smaller than one `tsconfig.json` per such directory (or every package `tsconfig.json` made solution-style). Lib files lint cleanly on the tsgo backend today.
