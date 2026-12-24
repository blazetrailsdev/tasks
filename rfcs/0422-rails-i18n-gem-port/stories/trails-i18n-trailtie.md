---
title: "trails-i18n: port the Trailtie, load the available locales and install the plural backend"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-core
packages: ["trails-i18n"]
deps: ["trails-i18n-locale-generator"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-trailtie"
blocked-by: null
---

## Context

RFC § Design 5 and 6. **Completes the smallest useful slice.** Upstream:
`vendor/rails-i18n/v8.1.2/lib/rails_i18n/railtie.rb` (39 lines): the `rails-i18n`
initializer, `add`, `pattern_from`, `init_pluralization_module`.

In trails:

- `packages/devise-i18n/lib/trailtie.ts` has the same `add` and `patternFrom`.
- `packages/trailties/lib/trailties/i18n.ts:94-100` puts the engines' and the app's
  `config/locales` after what is already on the load path, and `:170-172` includes a
  module into the backend's class.
- `packages/i18n/lib/backend/base.ts:566-571` raises on a lookup while an unimported
  module is on the load path; `preloadTranslationFiles` (`:68`) imports them.
- `packages/trailties/lib/initializable.ts:260` awaits each initializer.

## Acceptance criteria

- [ ] The four methods and the initializer are ported, the initializer as `trails-i18n`. `config.trailsI18n` is
      `TrailsI18n`, and an empty `enabledModules` becomes all four modules.
- [ ] The initializer awaits the import of the files it adds. A test shows that
      `I18n.t` works in an app's own `config/initializers` file.
- [ ] A test boots an app with `availableLocales: ["en", "fr", "ru"]`. No other locale
      is on the load path, and it gets the texts in RFC § Verification for
      `distanceOfTimeInWords` (Russian 1, 2, 5, 11 and 21), `numberToCurrency`,
      `numberToHumanSize`, a long date and a failed length validation.
- [ ] Booted-app tests also cover: `availableLocales` unset loads all 123 locales; a
      single string works; `enabledModules = ["pluralization"]` loads only plural rules;
      a key in the app's `config/locales` beats the gem's; an engine's key beats it too.
- [ ] Plural rules work with the default backend, with
      `config.i18n.backend = new Chain(new Simple())`, and with fallbacks on.
