---
title: "The is-js-native page describes vite-plugin-trails: autoloading through Vite's graph, two dev topologies, typed constants, build targets"
status: in-progress
updated: 2026-12-15
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: rails-api
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11470
claim: "2026-12-15T16:50:23Z"
assignee: "is-js-native-page-describes-the-vite-plugin-setup"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/src/routes/is-js-native/+page.svelte` mentions this RFC's
work in one sentence of the "Vite serves your assets." card (`:222`): the app
can run Vite beside `trails server`, or be created with
`--dev-server=in-process`. It says nothing about the rest of the setup that
shipped under RFC 0286:

- `@blazetrails/vite-plugin-trails` (on npm from `0.1.0-alpha0.12`) is in
  every generated `vite.config.ts`. Its always-on part is the autoload import
  graph: `virtual:trails/autoload` is an `import.meta.glob` of the app, so
  Zeitwerk's file-to-constant convention runs inside Vite's (and vitest's)
  module graph, and `config/environment.ts` has no importer boilerplate.
- Two supported development topologies (RFC open question 1, amended
  2026-12-11): the vite_rails two-process default, and opt-in server mode,
  where `trails server` loads the app through Vite's module runner and a
  changed file reloads through Vite's hot update (whole-loader, open
  question 3).
- A typed constant table (`constants.generated.d.ts`), so
  `constantize("Post")` type-checks as `typeof Post`.
- `vite build` targets: a Node server entry, and one-bundle Cloudflare
  Worker and Lambda builds. The "Deploy wherever." cards already say
  "Bundled with Vite".

## Acceptance criteria

- [ ] The page describes the setup above in the page's existing voice and
      layout: either a reworked "Vite serves your assets." card or a new
      section or feature card, chosen in review. It names
      `@blazetrails/vite-plugin-trails` and links its API reference page.
- [ ] It says Zeitwerk autoloading runs through Vite's import graph, with
      nothing in `config/environment.ts` to wire up, and that the same graph
      serves vitest.
- [ ] Both development topologies are described as supported, the
      two-process one as the default, matching root `CLAUDE.md` (trails#11413).
- [ ] The typed constant table is mentioned, near "Typed from end to end."
      if that card is the better fit.
- [ ] No claim is made that the page cannot back with a shipped behaviour:
      each one is checked against `packages/vite-plugin-trails` and the
      generator on `main` when the PR is written.
- [ ] The website builds, and the page renders at phone width without
      horizontal scroll.
