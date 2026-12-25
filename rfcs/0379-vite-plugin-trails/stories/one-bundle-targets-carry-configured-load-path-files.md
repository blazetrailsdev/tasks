---
title: "vite-plugin-trails: carry config.i18n.loadPath files and non-module trailtie locales"
status: draft
updated: 2026-12-25
rfc: "0379-vite-plugin-trails"
cluster: null
packages: ["vite-plugin-trails", "trails-tsc"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11833. A one-bundle target (Cloudflare Worker, Lambda) carries the
`config/locales` of the application and its engines, and the module files a trailtie's
initializer pushes to `I18n.loadPath()`. Two kinds of file on the load path are still left
out, and no error is raised:

- **A file an application adds through `config.i18n.loadPath`, outside `config/locales`.**
  It reaches `I18n.loadPath()` only in `initializeI18n`, which runs in `beforeEagerLoad` and
  `afterInitialize` (`packages/trailties/lib/trailties/i18n.ts`, the static block and the
  `case "loadPath"` arm; Rails
  `vendor/rails/v8.1.4.1/activesupport/lib/active_support/i18n_railtie.rb:16,53-54`).
  `buildAutoload` stops at `setup_main_autoloader`
  (`packages/trails-tsc/lib/build-autoload.ts`), so neither `writeBoot` nor
  `applicationFiles` (`packages/vite-plugin-trails/lib/plugin.ts`) sees it.
- **A `.yml` or `.json` file that a trailtie pushes to `I18n.loadPath()`.** Both functions
  keep only `.js` / `.ts` files from that path, as RFC 0422 § Design 7 specified.
  `writeBoot` already carries such files from `config/locales`, as `{ source }` entries.

## Acceptance criteria

- [ ] In both one-bundle targets, a translation from a file named in `config.i18n.loadPath`
      outside `config/locales` resolves with no file system.
- [ ] So does one from a `.yml` file that a trailtie pushes to `I18n.loadPath()`.
- [ ] The framework's own `en` modules, whose load-path entries are not files, stay out of the
      boot table.
- [ ] A Node build is unchanged.
- [ ] `packages/vite-plugin-trails/test/build.trails.test.ts` covers both.
