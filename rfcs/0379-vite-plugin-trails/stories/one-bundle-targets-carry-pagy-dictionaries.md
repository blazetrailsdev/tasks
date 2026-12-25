---
title: "vite-plugin-trails: carry Pagy's own locale dictionaries in a one-bundle target"
status: draft
updated: 2026-12-25
rfc: "0379-vite-plugin-trails"
cluster: null
packages: []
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

Found while closing `pagy-finds-trails-i18n-in-one-bundle-targets` (trails#11857). From
reading the code; no Worker or Lambda build was run for it.

`Pagy::I18n` reads its own YAML dictionaries from the package at the first label, not through
`I18n.load_path`:

- `pathnames` is `[Pagy.ROOT.join("locales")]` and `load` picks the first `<locale>.yml` that
  exists (`packages/pagy/lib/modules/i18n/i18n.ts:43-45,71-86`; upstream
  `vendor/pagy/43.8.9/gem/lib/pagy/modules/i18n/i18n.rb:16,45-58`).
- `Pagy.ROOT` comes from `import.meta.dirname` (`packages/pagy/lib/pagy.ts:100`).

A `cloudflare-worker` or `serverless-lambda` bundle does not carry `packages/pagy/locales/*.yml`:
`applicationFiles` and `writeBoot` (`packages/vite-plugin-trails/lib/plugin.ts`,
`packages/trails-tsc/lib/build-autoload.ts`) take locale files only from `config/locales` and
the `.js` / `.ts` entries of `I18n.loadPath()`. So `isExist` is false for every locale. `load`
then falls back to `load({ locale: "en" })`, which is missing too and calls itself again without
end. Any helper that translates (`seriesNav`, `infoTag`) would overflow the stack.

The port of `i18n.rb` is faithful, and the gem always ships `en.yml`; the files are what is
missing. The fix belongs in the build, and `load` keeps Ruby's shape.

`one-bundle-targets-carry-configured-load-path-files` (this RFC) covers `.yml` files on
`I18n.loadPath()`. That includes `Pagy.translateWithTheSlowerI18nGemBang`, but not
`Pagy::I18n.pathnames`.

## Acceptance criteria

- [ ] In both one-bundle targets, booted from a directory without the application, a
      `Pagy::I18n.translate` of a shipped key answers the `en` text, and the `fr` text after
      `Pagy.I18n.setLocale("fr")`.
- [ ] A directory the application adds to `Pagy.I18n.pathnames()` in an initializer is carried too.
- [ ] `packages/pagy/lib/modules/i18n/i18n.ts` keeps the control flow of `i18n.rb:45-58`.
- [ ] A Node build is unchanged.
- [ ] `packages/vite-plugin-trails/test/build.trails.test.ts` covers it, and fails without the fix.
- [ ] If the build already works, close this story as `FALSIFIED:` with what was run.
