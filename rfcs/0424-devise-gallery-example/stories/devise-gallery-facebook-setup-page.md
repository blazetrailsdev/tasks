---
title: "devise-gallery: a setup page for omniauth-facebook"
status: in-progress
updated: 2026-12-28
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-facebook"]
deps: ["devise-gallery-github-setup-page"]
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11979
claim: "2026-12-28T14:36:43Z"
assignee: "devise-gallery-github-setup-page"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. `@blazetrails/omniauth-facebook` landed in trails#11911 (RFC 0448). Its README has the setup to start
from. With this app's Devise routes the callback URL is `/users/auth/facebook/callback`.

The page follows `devise-gallery-github-setup-page`, which makes a provider page one entry in the app and one in the
playground's scripts.

## Acceptance criteria

- [ ] The index lists `omniauth-facebook` under "Needs a provider", with a Facebook setup page.
- [ ] The page shows a complete `config.omniauth("facebook", …)`, where the app ID and secret come from, and where to
      enter the callback URL ("Valid OAuth redirect URIs").
- [ ] It says what the callbacks controller's `facebook()` method does with `auth.uid`, and what to do when Facebook
      sends no email, which happens when the person refuses the permission or has none.
- [ ] It says that `infoFields` decides which profile fields come back.
- [ ] The page says why there is no live demo.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The page opens in a playground tab without requesting the package, and the smoke test covers it.
- [ ] The gallery's README covers the new page.
