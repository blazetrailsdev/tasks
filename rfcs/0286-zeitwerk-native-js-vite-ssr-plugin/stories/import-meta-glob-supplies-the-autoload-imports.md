---
title: "import.meta.glob supplies the loader's imports and the boot's by-path loads"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: graph
packages: ["zeitwerk", "ruby-compat", "trails-tsc"]
deps: ["vite-plugin-trails-package-promotes-trails-plugin"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11369
claim: "2026-12-12T00:28:35Z"
assignee: "import-meta-glob-supplies-the-autoload-imports"
blocked-by: null
closed-reason: null
---

## Context

Three seams answer "how is this application file imported":

- `Loader#imports`, cpath → thunk, set only by a build's
  `install.generated.js` (`packages/trails-tsc/lib/build-autoload.ts:495-497`)
  and read only at generation 1 (`packages/zeitwerk/lib/core-ext/kernel.ts:73`);
- `Loader#importer` (`kernel.ts:78-79`), set by the application;
- `setLoadImporter` (`packages/ruby-compat/lib/load.ts:25`), for a file
  `rbFLoad` loads by path, beside `registerCompiledFiles` (`load.ts:62`), the
  path → thunk table a build writes as `boot.generated.js`
  (`build-autoload.ts:444-466`, RFC 0224).

Ruby has one: `Kernel#require`, which `define_autoload`'s `Module#autoload`
reaches (`vendor/zeitwerk/v2.7.3/lib/zeitwerk/loader.rb:547`). RFC 0213
rejected the generated table for development because it "goes stale as soon
as a file is added after the build". A glob in a virtual module does not:
Vite re-evaluates it when a matching file is added or removed.

## Acceptance criteria

- [ ] The plugin resolves `virtual:trails/autoload`. Its body is
      `import.meta.glob` over each loader's roots (`Trails.autoloaders`,
      `dirs`) and over the by-path boot files `BOOT_PATHS` lists
      (`build-autoload.ts:123-132`), read from the configured application.
- [ ] One path-keyed table holds both. `loadIseqEval` reads it as it reads
      `registerCompiledFiles` now, and Zeitwerk's `_evaluation` reads the same
      table for a file a loader owns, at generation 1. A later generation and a
      repeated `Kernel#load` import through `loadImport`, which the virtual module
      sets to an `import()` in the application's graph, so the `?zeitwerk=N` and
      fresh-load URLs re-evaluate (shipped in trails#11337).
- [ ] The plugin's `transform` adds the import of the virtual module to the
      application's `config/environment`; no application file names it.
- [ ] A custom root (`config.autoload_paths << "extras"`, a `push_dir` in an
      initializer) is in the table. A root added after the virtual module was
      loaded falls back to `import(url)` and logs once.
- [ ] A path outside the application root (a package-shipped engine's
      `app/models`) is imported by the host's own `import`, not the runner's,
      and the eager load of `ActionMailbox::InboundEmail` passes under the
      plugin (RFC § "Phase 0 findings", point 4).
- [ ] With the plugin active and the table not consulted, boot raises; it
      does not seat a second copy of each class.
- [ ] Under vitest with the plugin and with no `importer` set,
      `TopLevel.Post === (await import("../app/models/post.ts")).Post`, and an
      initializer that imports an app module by its `.js` specifier boots.
- [ ] The virtual module and the `transform` need no dev server: they work
      wherever the plugin is in a Vite or vitest config. This story does not
      load an application through the module runner; that is
      `plugin-loads-app-code-through-the-module-runner`, which depends on
      this one so that the table and its fallback exist first.
- [ ] Under plain Node, with no plugin, nothing changes.
- [ ] Zeitwerk's ported bodies and tests are not edited; the change in
      `packages/zeitwerk` is confined to `@noRailsEquivalent` members, and
      `parity:api` / `parity:test` deltas for `zeitwerk` are zero.

- [ ] Tests: under the plugin, a reload of an edited file and a repeated
      `Kernel#load` re-evaluate the file in Vite's graph.

trails#11337 shipped the virtual module, the transform, the shared table and
the `loadImport` seam. What is left is the end-to-end tests named above (the
`TopLevel.Post` identity, the `.js`-specifier initializer, the
`ActionMailbox::InboundEmail` eager load, reload and repeated load), and
importing a path outside the root with the host's own `import`. The logging
and raising criteria moved to
`autoload-table-fallback-logs-and-unconsulted-table-raises`.

## Notes

This story does not depend on RFC open question 1: under every answer the
plugin supplies the imports under vitest. If question 1 is ruled no, the
package it lives in is created by the narrowed
`vite-plugin-trails-package-promotes-trails-plugin` (RFC § "What each ruling
changes").
