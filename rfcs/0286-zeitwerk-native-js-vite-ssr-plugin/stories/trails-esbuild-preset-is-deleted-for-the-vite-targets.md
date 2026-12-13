---
title: "trailsEsbuildPreset is deleted now the Vite targets replace it"
status: in-progress
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 0
pr: trails#11388
claim: "2026-12-13T03:02:39Z"
assignee: "trails-esbuild-preset-is-deleted-for-the-vite-targets"
blocked-by: null
closed-reason: null
---

## Context

trails#11380 moved both one-bundle examples from an esbuild script to
`vite build` with `trailsPlugin({ target })`. `trailsEsbuildPreset`
(`packages/trailties/lib/esbuild.ts:15`, exported as
`@blazetrails/trailties/esbuild` at `packages/trailties/package.json:44`) now
has no caller in this repo. It is surface Rails does not have, and it repeats
facts the plugin now owns in `packages/vite-server-trails/lib/plugin.ts`: the
`createRequire` banner, the `workerd` / `worker` conditions, and the stub for
nokogiri's extension. The stub carries a second CONVERGEABLE receipt for
`nokogiri-extension-fails-in-workerd-runtime-wasm-compile`.

It is a published subpath, so an application outside this repo may import it.
trails#11380 left it in place for that reason.

## Acceptance criteria

- `packages/trailties/lib/esbuild.ts`, its `./esbuild` export and any test of
  it are deleted, or the operator rules that the subpath stays and this story
  closes with that ruling.
- The nokogiri stub is receipted in one place only.
- The changelog names `trailsPlugin({ target })` as the replacement.
