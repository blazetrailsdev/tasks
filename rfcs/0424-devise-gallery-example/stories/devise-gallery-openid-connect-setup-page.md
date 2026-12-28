---
title: "devise-gallery: a setup page for omniauth-openid-connect, once RFC 0452 lands"
status: in-progress
updated: 2026-12-28
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-openid-connect"]
deps: ["devise-gallery-github-setup-page", "omniauth-openid-connect-callback-phase"]
deps-rfc: []
est-loc: 130
priority: null
pr: trails#11979
claim: "2026-12-28T14:36:43Z"
assignee: "devise-gallery-github-setup-page"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. `@blazetrails/omniauth-openid-connect` is not ported yet: RFC 0452 is a draft. This story depends on
`omniauth-openid-connect-callback-phase`, the last story there, whose README shows one setup with discovery and one
without. Take the option names from the package once it lands.

The gem is configured with its own redirect URI, so with this app's Devise routes `clientOptions.redirectUri` must be
the full URL of `/users/auth/openid_connect/callback`.

`@blazetrails/omniauth-openid` is a different protocol, and its page already says so
(`examples/devise-gallery/app/views/provider-setups/openid.html.tse`). **The two names overlap:** a check for
`omniauth-openid` also matches `omniauth-openid-connect`, as the smoke test's pattern and its wait for page text do
(`packages/website/playground/scripts/smoke-devise.mjs:227-236`).

**The method's name.** Devise routes the callback to `#${provider}` (`packages/devise/lib/trails/routes.ts:373`), and
`methodForAction` (`packages/actionpack/lib/abstract-controller/base.ts:273`) looks for a method with exactly that
name. So the callbacks controller needs `openid_connect()`, with the underscore, unless a test shows otherwise.

The page follows `devise-gallery-github-setup-page`, which makes a provider page one entry in the app and one in the
playground's scripts.

## Acceptance criteria

- [ ] The index lists `omniauth-openid-connect` under "Needs a provider", with an OpenID Connect setup page.
- [ ] The page shows a complete `config.omniauth("openid_connect", …)` with discovery, an issuer, `clientSigningAlg`
      and the redirect URI, and where the client ID and secret come from.
- [ ] It says that one strategy covers any OpenID Connect provider, when to use a provider's own package instead, and
      how `name` lets an app have two.
- [ ] It names the method the callbacks controller needs, checked by running a callback with OmniAuth's test mode.
- [ ] It says to keep `auth.uid`, and to check that the provider has verified the email before trusting it.
- [ ] This page and the OpenID 2.0 page link to each other, and each says which one most people want.
- [ ] The tests and the smoke test tell the two packages apart: each fails if only one of the two pages renders.
- [ ] The page says why there is no live demo.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The page opens in a playground tab without requesting the package, and the smoke test covers it.
- [ ] The gallery's README covers the new page.
