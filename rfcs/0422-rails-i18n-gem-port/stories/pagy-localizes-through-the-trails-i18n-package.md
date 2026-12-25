---
title: "pagy: find trails-i18n by its npm package and load its locale modules"
status: in-progress
updated: 2026-12-25
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-consumers
packages: ["pagy", "trails-i18n"]
deps: ["trails-i18n-locale-generator"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11843
claim: "2026-12-25T04:15:44Z"
assignee: "pagy-localizes-through-the-trails-i18n-package"
blocked-by: null
---

## Context

RFC § Design 8. `Calendar.localizeWithTrailsI18nGem`
(`packages/pagy/lib/classes/calendar/calendar.ts:56-78`; upstream
`vendor/pagy/43.8.9/gem/lib/pagy/classes/calendar/calendar.rb:26-35`) reads
`Gem.loadedSpecs["rails-i18n"]`. That table is always empty
(`packages/ruby-compat/lib/gem.ts:89`), so the method always raises. It also adds
`rails/locale/<locale>.yml`, a file the package does not have.

Precedent for finding a package: `packages/et-orbi/lib/info.ts:80-86`, from
`et-orbi-tzinfo-version-reads-package-json`.

## Acceptance criteria

- [ ] The method finds `@blazetrails/trails-i18n` through its `package.json` and adds its
      `rails/locale/<locale>` modules. It does not read `Gem.loadedSpecs`.
- [ ] The package is an optional peer of pagy. Without it, `TrailsI18nLoadError` is
      raised, and the message names the npm package.
- [ ] With the built package, `localizeWithTrailsI18nGem("fr")` makes a calendar month
      label French.
- [ ] The two upstream examples keep their names
      (`packages/pagy/test/pagy/classes/calendar/calendar.test.ts:40-78`).
- [ ] The CLAUDE.md and `config/pagy.ts` text about this method is still correct.
