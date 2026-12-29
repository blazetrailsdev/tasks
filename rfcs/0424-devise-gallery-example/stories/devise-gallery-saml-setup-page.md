---
title: "devise-gallery: a setup page for omniauth-saml, once RFC 0453 lands"
status: in-progress
updated: 2026-12-29
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-saml"]
deps: ["devise-gallery-github-setup-page", "omniauth-saml-single-logout"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12006
claim: "2026-12-29T01:45:46Z"
assignee: "devise-gallery-saml-setup-page"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. `@blazetrails/omniauth-saml` is not ported yet: RFC 0453 is a draft. This story depends on
`omniauth-saml-single-logout`, the last story there, so that the page can cover logout. Take the option names from the
package once it lands.

SAML differs from the other providers in ways the page has to cover:

- There is no client ID or secret. The app and the identity provider exchange metadata, and the app trusts the
  provider's certificate.
- The provider answers with a POST from its own site to `/users/auth/saml/callback`. That POST has no authenticity
  token, and a browser leaves a `SameSite=Lax` session cookie out of it. The gallery's callbacks controller skips
  forgery protection for `failure` only
  (`examples/devise-gallery/app/controllers/users/omniauth-callbacks-controller.ts`).
- The gem has no protection against a replayed response (RFC 0453 § 5.6).

The page follows `devise-gallery-github-setup-page`, which makes a provider page one entry in the app and one in the
playground's scripts.

## Acceptance criteria

- [ ] The index lists `omniauth-saml` under "Needs a provider", with a SAML setup page.
- [ ] The page shows a complete `config.omniauth("saml", …)` with the app's entity ID, and the provider's sign-in URL
      and certificate. It says where each comes from, and the metadata URL to give the provider.
- [ ] It shows the callbacks controller's `saml()` method, with forgery protection skipped for that action alone, and
      says why that is needed. A test posts to the callback without a token, using OmniAuth's test mode.
- [ ] It says what the missing session cookie means for linking an account that is signed in.
- [ ] It says which attribute becomes `auth.uid`, and that the default, the `NameID`, may change on each sign-in if the
      provider sends a transient one.
- [ ] It says what single logout needs, and that a response can be replayed while it is valid.
- [ ] The page says why there is no live demo.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The page opens in a playground tab without requesting the package, and the smoke test covers it.
- [ ] The gallery's README covers the new page.
