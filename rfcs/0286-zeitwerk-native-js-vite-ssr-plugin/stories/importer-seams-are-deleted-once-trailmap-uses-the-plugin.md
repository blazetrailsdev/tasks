---
title: "Loader#importer and setLoadImporter are deleted once trailmap loads through the plugin"
status: blocked
updated: 2026-12-11
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: graph
packages: ["zeitwerk", "ruby-compat", "trailties"]
deps: ["environment-template-drops-the-importer-boilerplate"]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-12-11T14:43:43Z"
assignee: "autoload-table-fallback-logs-and-unconsulted-table-raises"
blocked-by: "waiting on a trailmap PR that lists the vite-server-trails plugin and drops setLoadImporter (criterion 1), and on the operator ruling RFC 0286 open question 5"
closed-reason: null
---

## Context

Not to be started unless RFC open question 5 is ruled "delete". Under "keep as
a documented seam" this story closes `FALSIFIED:`.

`Loader#importer` (`packages/zeitwerk/lib/loader.ts`, RFC 0213 story
`rfc-0213-records-loader-importer`) and `setLoadImporter`
(`packages/ruby-compat/lib/load.ts`, trails#10221) let a host with a module
graph of its own supply `import()`. Both are `@noRailsEquivalent PERMANENT`.
After `environment-template-drops-the-importer-boilerplate`, no template or
example in trails sets either.

trailmap, a `trails new` application in its own repository, still does: RFC
0142 story `trailmap-boots-in-process-under-vitest` has its
`config/environment.ts` call `setLoadImporter((url) => import(url))`. Deleting
the seams before trailmap has the plugin breaks it at its next trails bump.

## Acceptance criteria

- [ ] trailmap's `vite.config.ts` lists the plugin and its
      `config/environment.ts` sets neither seam, in a trailmap PR that merges
      first. That PR's number is recorded here.
- [ ] `setLoadImporter` and `Loader#importer` are deleted, with their tests
      (`packages/ruby-compat/test/load.trails.test.ts`,
      `packages/zeitwerk/test/callbacks.trails.test.ts`) and the paragraph in
      `packages/zeitwerk/CLAUDE.md` § "`Module#autoload` is a build step" that
      documents `importer`.
- [ ] The plugin reaches the loader and `loadIseqEval` through the path-keyed
      table only. `pnpm parity:api:extra` for `zeitwerk` and `ruby-compat`
      does not grow.
- [ ] RFC 0142 story `trailmap-boots-in-process-under-vitest` is edited by PR
      in the tasks repo: its `setLoadImporter` criterion is replaced by "lists
      the plugin". Its status is not touched.

## Definition of done

Deleting the seams while any host in trails or trailmap still sets one does
not close this story.
