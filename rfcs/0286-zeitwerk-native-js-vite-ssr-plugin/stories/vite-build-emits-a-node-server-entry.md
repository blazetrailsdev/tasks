---
title: "vite build emits client assets and a Node server entry that runs without Vite"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: build
packages: ["trails-tsc", "trailties", "vite-assets"]
deps: ["import-meta-glob-supplies-the-autoload-imports"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11376
claim: "2026-12-12T11:14:37Z"
assignee: "unconsulted-autoload-table-raises-for-every-entry"
blocked-by: null
closed-reason: null
---

## Context

A production build today is three steps in
`packages/trailties/lib/generators/trails/app/templates/Dockerfile.tt:52-61`:
the package's `build` script, a copy of non-TypeScript files into `dist`, and
`trails build --no-check` inside `dist`, which writes
`.trails/entry.generated.js`, `autoload/install.generated.js` and
`boot.generated.js` (`packages/trails-tsc/lib/build-autoload.ts:444-515`). The
container then runs rackup on `config.js` (`Dockerfile.tt:75`), and
`load_compiled_entry` imports the entry
(`packages/trailties/lib/application/bootstrap.ts:53-65`). Client assets are a
separate `vite build` through vite_ruby (`assets:precompile`).

RFC 0258 made the compiled tree boot; RFC 0224 made by-path loads reach a
build.

## Acceptance criteria

- [ ] `vite build` with the plugin builds the client environment as today and
      a server environment for the `node` target: an entry with the virtual
      module's globs expanded to literal imports, the autoload manifest and
      the precompiled views embedded, `node_modules` external.
- [ ] The plugin gets names by running `buildAutoload`'s boot and walk; it
      does not reimplement either.
- [ ] The built entry boots under rackup with `vite` and the plugin package
      absent from `node_modules`, and serves a request. The test removes them.
- [ ] `Dockerfile.tt` is not edited unless RFC open question 7 is ruled (a).
      The `node` target is opt-in, and a test boots its output under rackup.
- [ ] `trails build` still writes `.trails/` for a host that does not bundle,
      and `assets:precompile` still triggers the build.
- [ ] `packages/trailties/test/production-boot.trails.test.ts` passes, and the
      nightly SSR bundle check (RFC 0241 story `vite-ssr-bundle-check-in-ci`)
      runs against the plugin's output.

## Notes

A Rollup bundle of the framework has thrown TDZ before (RFC 0189 story
`rollup-ssr-bundle-tdz-in-connection-adapters-cycles`, trails#10324). A new
cycle found here is filed against the package that owns it, not worked around
in the plugin.
