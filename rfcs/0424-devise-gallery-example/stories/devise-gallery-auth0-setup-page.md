---
title: "devise-gallery: a setup page for omniauth-auth0"
status: in-progress
updated: 2026-12-28
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-auth0"]
deps: ["devise-gallery-github-setup-page"]
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11979
claim: "2026-12-28T14:36:43Z"
assignee: "devise-gallery-github-setup-page"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. `@blazetrails/omniauth-auth0` landed in trails#11938 (RFC 0446). Its README has the setup to start
from. With this app's Devise routes the callback URL is `/users/auth/auth0/callback`.

`info.email` is the `email` claim as Auth0 sends it, with no check that it is verified
(`packages/omniauth-auth0/lib/omniauth/strategies/auth0.ts:274-279`). The gallery confirms a new OmniAuth account
without an email (`User.fromOmniauth`, `examples/devise-gallery/app/models/user.ts`), so the page has to cover this.

The page follows `devise-gallery-github-setup-page`, which makes a provider page one entry in the app and one in the
playground's scripts.

## Acceptance criteria

- [ ] The index lists `omniauth-auth0` under "Needs a provider", with an Auth0 setup page.
- [ ] The page shows a complete `config.omniauth("auth0", …)` with the client ID, secret and domain, and where they
      come from. It asks for the `openid` scope, and says that the ID token's claims are checked only with it.
- [ ] It says what the callbacks controller's `auth0()` method does with `auth.uid`, and to check `email_verified` in
      `auth.extra.rawInfo` before trusting `auth.info.email`.
- [ ] It mentions signing with a private key in place of the secret, and links to the package's README for it.
- [ ] The page says why there is no live demo.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The page opens in a playground tab without requesting the package, and the smoke test covers it.
- [ ] The gallery's README covers the new page.
