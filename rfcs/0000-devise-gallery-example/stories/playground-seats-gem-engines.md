---
title: "Playground: seat a gem engine's controllers, mailers, models, locales and views"
status: draft
updated: 2026-12-24
rfc: "0000-devise-gallery-example"
cluster: playground-runtime
packages: ["browser-runtime"]
deps: ["playground-packages-per-starter"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 6. `packages/browser-runtime/lib/main.ts:281-315` seats helpers and views for
turbo and actiontext, and routes for activestorage and turbo, from fixed globs. An engine
needs more than that:

- devise: `app/{controllers,helpers,mailers}`, `app/views`, `config/locales`
- devise-invitable and devise-security: controllers, views, locales and models
- devise-i18n: views, and locales found by `Dir.glob` (`packages/devise-i18n/lib/trailtie.ts`)
- devise-passwordless: controllers and a mailer

Files loaded by a computed path, such as `rbFRequire(Devise.loadPath, …)` and I18n's load
path, have to resolve through `registerCompiledFiles`
(`packages/ruby-compat/lib/load.ts:93`). In a tab `Bundler.require` skips every gem, since
none is in the virtual filesystem, so the app imports each engine itself, as
`examples/chat/config/application.ts` does.

## Acceptance criteria

- [ ] Which engines are seated comes from the starter's package list, not from a list of
      names in `main.ts`. Turbo, actiontext and activestorage move onto it.
- [ ] An app with Action Mailer, devise, devise-i18n, devise-invitable,
      devise-passwordless, devise-security, omniauth and omniauth-rails-csrf-protection
      boots in a tab, with no error in the console.
- [ ] Each engine's views render, its locales translate, and its controllers and mailers
      autoload.
- [ ] Overriding an engine's view from the app works, as on Node.
- [ ] A message delivered with the `test` method renders in the tab.
- [ ] Only locale files in `availableLocales` are fetched.
- [ ] A test in `packages/website/playground/test` or a smoke step covers each point.

## Notes

This is the riskiest story in the RFC: no Devise app has booted in a tab. File a bug in a
port as its own story in that package's RFC.
