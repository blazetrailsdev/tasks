---
title: "devise-gallery: switch every Devise page and email between five languages"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-i18n"]
deps:
  [
    "devise-gallery-omniauth-developer",
    "devise-gallery-passwordless",
    "devise-gallery-invitable",
    "devise-gallery-security-questions-and-verification",
  ]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11950
claim: "2026-12-27T18:05:59Z"
assignee: "devise-gallery-locales"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. devise-i18n's `Trailtie` loads the locales in `availableLocales`, or all 72
when it is unset (`packages/devise-i18n/lib/trailtie.ts`).

## Acceptance criteria

- [ ] The layout switches between English, Spanish, French, German and Japanese. The
      choice lasts for the session.
- [ ] Devise's pages, flash messages and emails follow the choice for all four account
      types. Messages from Warden, such as a timed-out session, do too.
- [ ] An email is written in the language chosen when it was sent.
- [ ] Views the gallery overrides use translation keys, with no English left in them. The
      gallery's own explanations stay in English.
- [ ] devise-passwordless's strings are translated in the app, for the four languages it
      does not ship.
- [ ] General validation messages come from `@blazetrails/trails-i18n` (RFC 0422). If it
      is published when this story starts, add it, and they are translated too. If not,
      they fall back to English and the page says why.
- [ ] A test fails when a Devise page or email in any of the five languages shows a
      missing translation.
