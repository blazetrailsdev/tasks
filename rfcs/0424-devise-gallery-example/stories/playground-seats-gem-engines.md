---
title: "Playground: seat engines from the starter's package list, and boot Action Mailer"
status: done
updated: 2026-12-25
rfc: "0424-devise-gallery-example"
cluster: playground-runtime
packages: ["browser-runtime"]
deps: ["playground-packages-per-starter"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11835
claim: "2026-12-25T01:16:42Z"
assignee: "playground-packages-per-starter"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 6.
`packages/browser-runtime/lib/main.ts:281-315` seats helpers and views for turbo and
actiontext, and routes for activestorage and turbo, from fixed globs. An engine needs more
than that:

- devise: `app/{controllers,helpers,mailers}`, `app/views`, `config/locales`
- devise-invitable and devise-security: controllers, views, locales and models
- devise-i18n: views, and locales found by `Dir.glob`
  (`packages/devise-i18n/lib/trailtie.ts`)
- devise-passwordless: controllers and a mailer

Files loaded by a computed path, such as `rbFRequire(Devise.loadPath, …)` and I18n's load
path, have to resolve through `registerCompiledFiles`
(`packages/ruby-compat/lib/load.ts:93`). In a tab `Bundler.require` skips every gem, since
none is in the virtual filesystem, so the app imports each engine itself, as
`examples/chat/config/application.ts` does.

## Acceptance criteria

- [ ] Which engines are seated comes from the starter's package list, not from a list of
      names in `main.ts`. Turbo, actiontext and activestorage move onto it, and chat and
      the blog behave as before.
- [ ] A seated engine's controllers, helpers, mailers, models, views and locales are all
      found. Overriding an engine's view from the app works, as on Node.
- [ ] Only locale files in `availableLocales` are fetched.
- [ ] Action Mailer boots in a tab, and a message delivered with the `test` method renders.
- [ ] A test in `packages/website/playground/test` or a smoke step covers each point.

## Notes

`playground-boots-devise` is the check with the Devise engines. This story lists what they
need so that the seating covers it.
