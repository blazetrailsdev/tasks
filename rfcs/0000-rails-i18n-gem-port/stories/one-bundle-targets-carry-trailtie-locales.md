---
title: "vite-plugin-trails: carry locale files that a trailtie adds to the load path"
status: draft
updated: 2026-12-23
rfc: "0000-rails-i18n-gem-port"
cluster: rails-i18n-consumers
packages: ["vite-plugin-trails", "trails-tsc", "rails-i18n", "devise-i18n"]
deps: ["rails-i18n-trailtie"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design 7 and Open question 4. `one-bundle-targets-carry-locale-files`
(trails#11421) put the app's and the engines' `config/locales` in the one-bundle targets:
`ENGINE_PATHS` (`packages/vite-plugin-trails/lib/plugin.ts:71`) and the `config/locales`
arm in `packages/trails-tsc/lib/build-autoload.ts:439`.

rails-i18n and devise-i18n do not use `config/locales`. Their trailties glob their own
package directory (`packages/devise-i18n/lib/trailtie.ts`), which a bundle does not have,
so the glob finds nothing and no error is raised.

## Acceptance criteria

- [ ] In both one-bundle targets, a translation from rails-i18n, a Russian plural and a
      translation from devise-i18n resolve with no file system.
- [ ] With `availableLocales: ["en", "fr"]`, no other locale of either package is in the
      bundle.
- [ ] A package can take part without the plugin naming it.
- [ ] `packages/vite-plugin-trails/test/build.trails.test.ts` covers this.
