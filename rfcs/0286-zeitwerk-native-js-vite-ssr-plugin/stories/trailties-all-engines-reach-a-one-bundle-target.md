---
title: "trailties-all-engines-reach-a-one-bundle-target"
status: in-progress
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11388
claim: "2026-12-13T03:02:39Z"
assignee: "trails-esbuild-preset-is-deleted-for-the-vite-targets"
blocked-by: null
closed-reason: null
---

## Context

`trailsPlugin({ target: "cloudflare-worker" })` and `target: "serverless-lambda"`
build one bundle with nothing external (`packages/vite-server-trails/lib/plugin.ts`,
`bundleOutput`). An application that imports `@blazetrails/trailties/all`, as a
generated one does, boots from such a bundle without its engines, and then
raises `Zeitwerk::Error` "the autoload manifest of loader trails.once does not
match its configuration, run trails build".

`packages/trailties/lib/all.ts` imports `active_storage`, `action_cable`,
`action_mailbox` and `action_text` engines through computed specifiers
(`const activeStorageEngine = ...; import(activeStorageEngine)`) because they
are optional, and rescues `LoadError`
(`vendor/rails/v8.1.4.1/railties/lib/rails/all.rb`). Rollup leaves a computed
import alone, so the engine is not in the bundle and the `LoadError` is
swallowed. `buildAutoload` boots through Node, finds the engines and records
actiontext's `autoloadOncePaths` in the manifest, so the digests differ.

Two further things to settle when the engines are bundled:

- `@blazetrails/image-processing` imports `wasm-vips`, whose browser build,
  picked by the Worker target's conditions, evaluates `new Worker(...)` at
  module evaluation: "Worker is not defined". The Worker bundle inlines dynamic
  imports, so it is evaluated at load.
- `packageDirname` (`packages/vite-server-trails/lib/runtime.ts`) places an
  engine at its build-time path relative to the application. An engine above
  the application root (a monorepo's hoisted `node_modules`) clamps at `/` where
  the bundle is mounted shallower than that, `/bundle` in workerd, and the
  relative paths in the manifest's digest then differ.

## Acceptance criteria

- An application that imports `@blazetrails/trailties/all` builds and boots
  under both one-bundle targets with no file system, with each installed
  engine in the bundle and an uninstalled one skipped as `rails/all` skips it.
- An engine's `app/` constants autoload, and its routes draw, in that bundle.
- An engine installed above the application root works under a one-segment
  mount directory.
- `boots the %s bundle where no application file exists` in
  `packages/vite-server-trails/test/build.trails.test.ts` keeps the fixture's
  `import "@blazetrails/trailties/all"`.
- The limit is removed from `packages/trailties/CLAUDE.md`.
