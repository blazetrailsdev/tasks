---
title: "Loader#importer is deleted once trailmap loads through the plugin; setLoadImporter becomes internal"
status: blocked
updated: 2026-12-14
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: graph
packages: ["zeitwerk", "ruby-compat", "trailties", "vite-plugin-trails"]
deps: ["environment-template-drops-the-importer-boilerplate"]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-12-11T14:43:43Z"
assignee: "autoload-table-fallback-logs-and-unconsulted-table-raises"
blocked-by: "waiting on a trailmap PR that moves to 0.1.0-alpha0.13 or later, lists @blazetrails/vite-plugin-trails and drops loader.importer (criterion 1); open question 5 was ruled 2026-12-14"
closed-reason: null
---

## Context

RFC open question 5 was ruled on 2026-12-14: delete `Loader#importer`, keep
`setLoadImporter` as an internal hook. The slug predates the ruling.

`Loader#importer` (`packages/zeitwerk/lib/loader.ts`, RFC 0213 story
`rfc-0213-records-loader-importer`) and `setLoadImporter`
(`packages/ruby-compat/lib/load.ts`, trails#10221) let a host with a module
graph of its own supply `import()`. Both are `@noRailsEquivalent PERMANENT`.
No template in trails sets either. In server mode the plugin itself calls
`setLoadImporter` (`packages/vite-plugin-trails/lib/plugin.ts`, `api.load`) to
send application files through the module runner, so that one stays.

trailmap, a `trails new` application in its own repository, still sets
`loader.importer` in `config/environment.ts` and is on `0.1.0-alpha0.8`.
`@blazetrails/vite-plugin-trails` is on npm from `0.1.0-alpha0.12`; the first
release whose packages all use that name is `0.1.0-alpha0.13`. Deleting the
seam before trailmap has the plugin breaks it at its next trails bump.

## Acceptance criteria

- [ ] trailmap is on `0.1.0-alpha0.13` or later, the Vite config its vitest
      run uses lists the plugin, and its `config/environment.ts` no longer
      sets `loader.importer`, in a trailmap PR that merges first. That PR's
      number is recorded here.
- [ ] `Loader#importer` is deleted, with its tests
      (`packages/zeitwerk/test/callbacks.trails.test.ts` and the importer case
      in `reload-generation.trails.test.ts`), and `loadImport` loses the
      parameter that carried it (`packages/zeitwerk/lib/core-ext/kernel.ts`,
      `packages/ruby-compat/lib/load.ts`).
- [ ] `setLoadImporter` stays, marked `@internal`, documented as the plugin's
      hook and not for application code. It leaves the main entry
      (`packages/ruby-compat/lib/index.ts`); the plugin keeps importing it
      from `@blazetrails/ruby-compat/load`.
- [ ] No test fixture application or guide sets `loader.importer` or calls
      `setLoadImporter`: `packages/trailties/test/application/rake.test.ts`,
      `packages/vite-plugin-trails/test/application.trails.test.ts` and
      `packages/website/docs/guides/initialization.md` are updated.
- [ ] `packages/zeitwerk/CLAUDE.md` § "`Module#autoload` is a build step" no
      longer documents `importer`, and says what `setLoadImporter` is for.
- [ ] `pnpm parity:api:extra` for `zeitwerk` and `ruby-compat` does not grow.
- [ ] Story `trailmap-boots-in-process-under-vitest` is edited by PR in the
      tasks repo: its `setLoadImporter` criterion is replaced by "lists the
      plugin". Its status is not touched.

## Definition of done

Deleting `Loader#importer` while any host in trails or trailmap still sets it
does not close this story.
