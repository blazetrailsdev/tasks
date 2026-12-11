---
title: "autoload-table-fallback-logs-and-unconsulted-table-raises"
status: in-progress
updated: 2026-12-11
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11350
claim: "2026-12-11T14:43:43Z"
assignee: "autoload-table-fallback-logs-and-unconsulted-table-raises"
blocked-by: null
closed-reason: null
---

## Context

trails#11337 made `@blazetrails/vite-server-trails`' `virtual:trails/autoload` register an
`import.meta.glob` of the application root through `registerCompiledFiles`
(`packages/ruby-compat/lib/load.ts`). Zeitwerk's `_evaluation`
(`packages/zeitwerk/lib/core-ext/kernel.ts`) reads it through `compiledFileEvaluation` and
otherwise falls back to `importer` / `import(url)`. Two criteria from
`import-meta-glob-supplies-the-autoload-imports` were not shipped there.

## Acceptance criteria

- [ ] With the plugin's table registered, a loader-owned file under the application root that
      is missing from the table falls back to `import(url)` and logs once per process.
- [ ] With the plugin active and the table not consulted (no `config/environment` transform
      ran), boot raises instead of seating a second copy of each class.
- [ ] Changes stay in `@noRailsEquivalent` members; zeitwerk parity deltas are zero.
