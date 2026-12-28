---
title: "devise-gallery-english-notices-are-marked-english"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11968
claim: "2026-12-27T23:38:33Z"
assignee: "classic-page-lists-the-unlocks-controller"
blocked-by: null
closed-reason: null
---

## Context

`examples/devise-gallery/app/views/layouts/application.html.tse` marks `.flash` with `lang="<%= I18n!.locale() %>"`,
which is right for Devise's notices. The gallery's own notices are always in English, so in Spanish, French, German or
Japanese a screen reader reads them with the wrong voice. Found in the review of trails#11950, which had no room left
under the LOC ceiling.

The 13 English notices are in 7 controllers under `examples/devise-gallery/app/controllers/`:

- `two-factor-controller.ts:32,37,52,62,73`
- `demo/authenticator-codes-controller.ts:22`
- `demo/expired-locks-controller.ts:11,18`
- `demo/expired-accounts-controller.ts:16`
- `demo/messages-controller.ts:8`
- `demo/seeded-admins-controller.ts:10`
- `demo/aged-invitations-controller.ts:17`
- `demo/seeded-teammates-controller.ts:9`

`redirect_to` takes a `flash:` hash beside `notice:` and `alert:`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/flash.rb`), so each can send
`flash: { lang: "en" }` for the layout to read.

## Acceptance criteria

- With another language chosen, each notice above is in an element with `lang="en"`.
- Devise's notices, and the translated ones of `invitations-controller.ts` and
  `users/omniauth-callbacks-controller.ts`, keep the chosen language.
- A test covers one notice of each kind.
