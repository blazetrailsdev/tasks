---
title: "config/environment.ts loses the importer lines, in the template and the examples"
status: done
updated: 2026-12-11
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: graph
packages: ["trailties", "zeitwerk", "ruby-compat"]
deps: ["import-meta-glob-supplies-the-autoload-imports"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11337
claim: "2026-12-10T18:13:10Z"
assignee: "vite-plugin-trails-package-promotes-trails-plugin"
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
      plugin with its server mode off, so it supplies the import graph under
      vitest and changes nothing about how `trails server` runs. Server
      mode stays off in the default template; the opt-in `trails new` flag
      is `trails-new-app-runs-on-trails-server-alone`.
- [ ] The three examples drop the lines and their suites pass.
- [ ] `packages/trailties/test/generators/app-generator.test.ts` asserts the
      new template and no longer asserts the lambdas.
- [ ] `setLoadImporter` and `Loader#importer` are not deleted here. No
      template or example sets them; the seams stay until
      `importer-seams-are-deleted-once-trailmap-uses-the-plugin`.
- [ ] `packages/zeitwerk/CLAUDE.md` § "`Module#autoload` is a build step" is
      rewritten where it says `trails new` sets `loader.importer`.
