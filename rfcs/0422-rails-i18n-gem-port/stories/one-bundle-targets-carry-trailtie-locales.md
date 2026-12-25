---
title: "vite-plugin-trails: carry locale files that a trailtie adds to the load path"
status: in-progress
updated: 2026-12-25
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-consumers
packages: ["vite-plugin-trails", "trails-tsc", "trails-i18n", "devise-i18n"]
deps: ["trails-i18n-trailtie"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11833
claim: "2026-12-25T00:44:29Z"
assignee: "one-bundle-targets-carry-trailtie-locales"
blocked-by: null
---

## Context

RFC § Design 7, which picks the mechanism.
`one-bundle-targets-carry-locale-files` (trails#11421) put the app's and the engines'
`config/locales` in the one-bundle targets: `ENGINE_PATHS`
(`packages/vite-plugin-trails/lib/plugin.ts:71`) and the `config/locales` arm in
`packages/trails-tsc/lib/build-autoload.ts:439`.

trails-i18n and devise-i18n do not use `config/locales`. Their trailties glob their own
package directory (`packages/devise-i18n/lib/trailtie.ts`), which a bundle does not have,
so the glob finds nothing and no error is raised.

`buildAutoload` runs the app's initializers before it calls `writeBoot`
(`build-autoload.ts:87-91`, `:120`), so `I18n.loadPath()` already lists the files, filtered
by `availableLocales`. `applicationFiles` (`plugin.ts:304`) decides what is mounted.

## Acceptance criteria

- [ ] When `locales` is on, `writeBoot` adds every module file on `I18n.loadPath()` to the
      boot table, except the framework's own `en` modules, which are bundled already.
      `applicationFiles` mounts the same files.
- [ ] Neither tool names trails-i18n or devise-i18n, and neither package adds a declaration.
- [ ] In both one-bundle targets, a translation from trails-i18n, a Russian plural and a
      translation from devise-i18n resolve with no file system.
- [ ] With `availableLocales: ["en", "fr", "ru"]`, no other locale of either package is in
      the bundle. With it unset, all are.
- [ ] A Node build, which has a file system, is unchanged.
- [ ] `packages/vite-plugin-trails/test/build.trails.test.ts` covers this, with a guest
      trailtie that pushes to `I18n.loadPath()`.
- [ ] The READMEs of trails-i18n and vite-plugin-trails say that a per-environment
      `availableLocales` needs a build in that environment.
