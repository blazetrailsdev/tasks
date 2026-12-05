---
title: "break-trails-tsc-activerecord-cli-reference-cycle"
status: done
updated: 2026-12-05
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11132
claim: "2026-12-05T02:58:56Z"
assignee: "break-trails-tsc-activerecord-cli-reference-cycle"
blocked-by: null
closed-reason: null
---

## Context

`openapi-imports-jbuilder-key-formatter` wants `packages/trails-tsc/lib/plugins/openapi.ts` to import `KeyFormatter` from `@blazetrails/jbuilder/key-formatter` (Rails' single `Jbuilder::KeyFormatter`, `vendor/jbuilder/v2.14.1/lib/jbuilder/key_formatter.rb:6-31`). Adding `{ "path": "../jbuilder" }` to `packages/trails-tsc/tsconfig.json` fails `tsc --build` with TS6202: the project-reference cycle is trails-tsc → jbuilder → trailties (`packages/jbuilder/tsconfig.json`) → activerecord-cli (`packages/trailties/tsconfig.json:18`) → trails-tsc (`packages/activerecord-cli/tsconfig.json:30`). activerecord-cli only needs trails-tsc for a type (`type TrailsTsc = typeof import("@blazetrails/trails-tsc")`, `packages/activerecord-cli/lib/tsc-wrapper/cli.ts:477`) behind a dynamic `import(specifier)`; trailties reaches activerecord-cli by dynamic import (`packages/trailties/lib/commands/build.ts:87`). So the cycle is wider than the jbuilder `build:templates` devDependency the original story names.

## Acceptance criteria

- `tsc --build` has no cycle when trails-tsc references jbuilder: the activerecord-cli → trails-tsc (or trailties → activerecord-cli) project reference is removed, with the type-only use converged so no reference is needed.
- `pnpm build` from a clean tree still succeeds.
