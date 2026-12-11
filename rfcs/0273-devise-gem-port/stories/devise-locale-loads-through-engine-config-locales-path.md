---
title: "devise: load the locale through the engine's config/locales path"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11341
claim: "2026-12-11T01:02:31Z"
assignee: "devise-engine-autoloads-app-controllers"
blocked-by: null
closed-reason: null
---

## Context

trails#11304 seats devise's English locale in `packages/devise/lib/trails.ts` with
`I18n.registerLocaleModule(enPath, { en })` + `I18n.loadPath().push(enPath)`, copying
`packages/responders/lib/responders.ts:50-55`. Rails' engine never names the file: `Devise::Engine`
(`vendor/devise/v5.0.4/lib/devise/rails.rb`) inherits `paths["config/locales"]`
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb`), and
`Rails::Engine`'s `add_locales` initializer pushes it onto `config.i18n.railties_load_path`
(trails: `packages/trailties/lib/engine.ts:518`, glob `**/*.{ts,js,json}` at
`engine/configuration.ts:61`). That path fails for a `.ts` locale today because
`I18n::Backend::Base#load_js` (`packages/i18n/lib/backend/base.ts:547`) only reads modules
registered beforehand, and the engine's root is the package root while the locale lives at
`lib/config/locales/en.ts`.

## Acceptance criteria

- The explicit `registerLocaleModule` / `loadPath().push` in `Devise::Engine` is gone; the locale
  arrives through the engine's `config/locales` path, as in Rails.
- The engine's `config/locales` resolves to `lib/config/locales` (dist `config/locales`), and
  the `.ts` / `.js` locale module there is loaded by the awaited boot step.
