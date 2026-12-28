---
title: "devise-gallery: a setup page for omniauth-google-oauth2"
status: in-progress
updated: 2026-12-28
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-google-oauth2"]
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

RFC § Design 7. `@blazetrails/omniauth-google-oauth2` landed in trails#11938 (RFC 0451). Its README has the setup to
start from. The provider is `google_oauth2`, so with this app's Devise routes the callback URL is
`/users/auth/google_oauth2/callback`.

**The method's name.** Devise routes the callback to `#${provider}` (`packages/devise/lib/trails/routes.ts:373`), and
`methodForAction` (`packages/actionpack/lib/abstract-controller/base.ts:273`) looks for a method with exactly that
name. So the callbacks controller needs `google_oauth2()`, with the underscore, unless a test shows otherwise.

The page follows `devise-gallery-github-setup-page`, which makes a provider page one entry in the app and one in the
playground's scripts.

## Acceptance criteria

- [ ] The index lists `omniauth-google-oauth2` under "Needs a provider", with a Google setup page.
- [ ] The page shows a complete `config.omniauth("google_oauth2", …)`, where to create the OAuth client in the Google
      Cloud console, and the redirect URI to enter.
- [ ] It names the method the callbacks controller needs, checked by running a callback with OmniAuth's test mode.
- [ ] It says to keep `auth.uid`, and that `info.email` is set only when Google has verified the address, while
      `info.unverifiedEmail` always has it.
- [ ] It says how `hd` limits sign-in to a Workspace domain, and that `*` does not.
- [ ] The page says why there is no live demo.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The page opens in a playground tab without requesting the package, and the smoke test covers it.
- [ ] The gallery's README covers the new page.
