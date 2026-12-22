---
title: "devise_invitable: ship views as .tse and locales as .ts modules"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-controllers-mailer
packages: ["devise-invitable"]
deps: ["devise-invitable-package-setup"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:51Z"
assignee: "devise-invitable-views-and-locales"
blocked-by: null
closed-reason: null
---

## Context

`app/views/devise/invitations/{new,edit}.html.erb`,
`app/views/devise/mailer/invitation_instructions.{html,text}.erb` and
`config/locales/*.yml` (20 files). Precedent: devise's views
(`packages/devise/app/views/devise/**/*.html.tse`) and locale
(`packages/devise/lib/config/locales/en.ts`, loaded through the engine's
`config/locales` path per `devise-locale-loads-through-engine-config-locales-path`).

## Acceptance criteria

- [ ] Four templates ported as `.tse`, file names kebab-cased.
- [ ] All 20 locale files shipped as `.ts` modules and loaded through the
      engine's `config/locales` path; keys unchanged.
