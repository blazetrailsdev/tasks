---
title: "devise-gallery: sign in with OmniAuth's developer strategy"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth", "omniauth-rails-csrf-protection"]
deps: ["devise-gallery-core-modules", "playground-boots-devise"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11916
claim: "2026-12-27T01:38:27Z"
assignee: "devise-gallery-demo-lock-lookup-under-demo"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. The strategy is `packages/omniauth/lib/strategies/developer.ts`. Devise's
omniauth routes are drawn at `packages/devise/lib/trails/routes.ts:361-374`. The form the
strategy shows is OmniAuth's own page, not a view in the app.

## Acceptance criteria

- [ ] `User` lists `omniauthable`, with columns for the provider and uid.
- [ ] "Sign in with Developer" is a POST with an authenticity token. A GET, and a POST
      without a token, are refused, and the page shows both facts.
- [ ] The callback creates and signs in a new user, and links the account when that user
      is already signed in.
- [ ] An email that belongs to an existing password account is not signed in to it. The
      page explains why: this strategy proves nothing about who owns the email.
- [ ] Cancelling or failing returns to the page with Devise's message.
- [ ] The page says the strategy must never be used in production, and the app registers
      it only outside production.
- [ ] The flow works under the playground's `/preview/<tab>` prefix. Tests cover the
      success, failure and refused cases.
