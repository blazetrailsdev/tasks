---
title: "activerecord-cli installs and type-checks without the views stack"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: boundary
packages: [activerecord-cli]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#10955
claim: "2026-12-01T03:11:41Z"
assignee: "activerecord-cli-drops-trails-tsc-runtime-dep"
blocked-by: null
---

## Context

`packages/activerecord-cli/package.json` lists `@blazetrails/trails-tsc` in
`dependencies`. That pulls in zeitwerk, rack, tse-compiler,
ts-json-schema-generator and typescript-5, plus the peers actionpack and
actionview, so the install closure is 33 packages instead of 17.

The static imports are:

- `tsc-wrapper/cli.ts:31`: `buildViews`, `decodeLineMappings`
- `tsc-wrapper/ar-program.ts:1-7`: `createTrailsSolutionBuilder`, `remapLine`
  and types
- `ar-models-plugin.ts:1`: types
- `tsc-wrapper/index.ts:20-21`: re-exports

RFC § Design, "Packages and dependency graph".

## Acceptance criteria

- [ ] `@blazetrails/trails-tsc` is removed from `dependencies` and declared
      as an optional peer (`peerDependenciesMeta`).
- [ ] The views build loads by dynamic `import()` only when the tsconfig
      names the views plugin; when that plugin's package is missing, the CLI
      prints one hint line and continues. TSE source-map decoding loads by
      dynamic `import()` only when the program holds a `.tse.ts` shim, since
      views can be built by `trails-tsc-views` under a tsconfig that names no
      plugin (`examples/homepage/scripts/check-hero.mjs`). This is
      transitional: `trails-build-typechecks-and-builds-views-once` removes
      the bin's views build, and only the source-map decode stays.
- [ ] The `-b` path loads the solution builder dynamically, or from tsc-core
      once `extract-tsc-core-package` lands.
- [ ] The neutral types (`TscPlugin`, `LineDelta`, `VirtualizeOutput`) no
      longer come from trails-tsc.
- [ ] An ESLint `no-restricted-imports` rule on
      `packages/activerecord-cli/lib/**` forbids static imports of
      `@blazetrails/trails-tsc*`, actionview, actionpack, zeitwerk and
      tse-compiler.
