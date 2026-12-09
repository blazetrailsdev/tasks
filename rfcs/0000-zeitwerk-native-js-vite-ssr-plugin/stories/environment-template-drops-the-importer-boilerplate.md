---
title: "config/environment.ts loses the importer lines, in the template and the examples"
status: draft
updated: 2026-12-08
rfc: "0000-zeitwerk-native-js-vite-ssr-plugin"
cluster: graph
packages: ["trailties", "zeitwerk", "ruby-compat"]
deps: ["import-meta-glob-supplies-the-autoload-imports"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/generators/trails/app/templates/config/environment.ts.tt:7-10`
writes

    Trails.autoloaders.each((loader) => {
      loader.importer = (url) => import(url);
    });
    setLoadImporter((url) => import(url));

where Rails' template is `require_relative "application"` and
`Rails.application.initialize!`
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/app/templates/config/environment.rb.tt`).
`examples/twitter-clone`, `examples/chatter` and `examples/electron-writebook`
carry the same lines; `examples/browser-sqlite` does not.

## Acceptance criteria

- [ ] The template is the `Trails` import, the `application` import and
      `export default await Trails.initialize()`. `vite.config.ts.tt` adds the
      plugin.
- [ ] The three examples drop the lines and their suites pass.
- [ ] `packages/trailties/test/generators/app-generator.test.ts` asserts the
      new template and no longer asserts the lambdas.
- [ ] `setLoadImporter` and `Loader#importer` are handled as RFC open question
      5 is ruled. If deleted, their tests
      (`packages/ruby-compat/test/load.trails.test.ts`,
      `packages/zeitwerk/test/callbacks.trails.test.ts`) go with them.
- [ ] `packages/zeitwerk/CLAUDE.md` § "`Module#autoload` is a build step" is
      rewritten where it says `trails new` sets `loader.importer`.
- [ ] A note on RFC 0142 story `trailmap-boots-in-process-under-vitest` records
      that its `setLoadImporter` criterion is superseded. That story's file is
      edited by PR in the tasks repo; its status is not touched.
