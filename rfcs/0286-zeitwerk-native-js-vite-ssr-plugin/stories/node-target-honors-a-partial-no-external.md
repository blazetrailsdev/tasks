---
title: "The node build target honors a noExternal list or RegExp"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11380
claim: "2026-12-12T13:35:49Z"
assignee: "node-target-honors-a-partial-no-external"
blocked-by: null
closed-reason: null
---

## Context

trails#11376 added `trailsPlugin({ target: "node" })`. In `configEnvironment`
(`packages/vite-server-trails/lib/plugin.ts`) the composed `rollupOptions.external` function reads
`isBundled = config.resolve?.noExternal === true`, so only `noExternal: true` is honored. With
`noExternal: ["pkg"]` or a RegExp, Vite inlines the package, then Rollup asks
`external(resolvedId, importer, true)` and the `/node_modules/` + `.js` arm answers true, so the
package is imported by relative path instead of bundled. The reviewer found this by reading
Vite and Rollup; it has not been reproduced by a run.

The limit is documented in `packages/trailties/CLAUDE.md` ("`vite build` for Node is opt-in").

It was not fixed there because the resolved call receives only a file path. A workspace-linked
package's path does not contain its package name, and a wrong match loads two copies of a package.
One route to try: record the bare specifier to resolved id mapping while the specifier is still
known (the `isResolved === false` call, or `resolveId`), then match the list against the specifier.

There is no Rails counterpart; this is Vite integration.

## Acceptance criteria

- [ ] A `node` target build with `noExternal: ["pkg"]`, and one with a RegExp, bundles that package,
      and every other dependency stays external.
- [ ] It holds for a package under `node_modules` and for a workspace-linked one, and no package is
      present both bundled and external.
- [ ] `noExternal: true` still bundles everything (`examples/serverless-lambda` `check:vite`).
- [ ] The limit is removed from `packages/trailties/CLAUDE.md`.
