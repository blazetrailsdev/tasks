---
title: "devise-gallery: a GitHub setup page over omniauth-github, and provider pages from one list"
status: in-progress
updated: 2026-12-28
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-github"]
deps: ["devise-gallery-provider-setup-pages"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11979
claim: "2026-12-28T14:36:43Z"
assignee: "devise-gallery-github-setup-page"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. `@blazetrails/omniauth-github` landed in trails#11910 (RFC 0449), after the setup pages did. The
OAuth 2 page now teaches the wrong thing: `examples/devise-gallery/providers/github.ts` writes a GitHub strategy by
hand, which that package replaces.

This story also prepares for the other provider pages, which depend on it. Two package names are written out in
each of these places:

- `examples/devise-gallery/app/models/plugin.ts:89-101`, the index entries.
- `examples/devise-gallery/app/controllers/provider-setups-controller.ts` and `config/routes.ts:43-44`.
- `examples/devise-gallery/test/integration/gallery.test.ts:32-47` and `strict-account.test.ts:198-199`.
- `packages/website/playground/scripts/declarations.ts:14`, `DECLARED_ONLY`.
- `packages/website/playground/scripts/smoke-devise.mjs:227-236`. Its patterns, `omniauth-(oauth2|openid)` and
  `Strategies::(OAuth2|OpenID)`, do not match `omniauth-github` or `omniauth-google-oauth2`.
- `packages/website/playground/test/starters.test.ts:106`.

`packages/omniauth-github/README.md` has the setup to start from. Its callback URL is for plain OmniAuth. With this
app's Devise routes it is `/users/auth/github/callback`.

## Acceptance criteria

- [ ] The index lists `omniauth-github` under "Needs a provider", with a GitHub setup page of its own.
- [ ] The page shows a complete `config.omniauth("github", …)` over the package, where to register the app and get the
      client ID and secret, and the callback URL.
- [ ] It says that `info.email` is the verified primary address only with `user` or `user:email` in the `scope`
      option, and may be null. The code shown sets that scope.
- [ ] It says what the callbacks controller needs, and that `auth.uid` is what to keep, not the email.
- [ ] The omniauth-oauth2 page still shows a hand-written strategy, for a provider that has no trails package, such
      as Discord. It says to look for a provider's own package first, and links to the pages that have one.
- [ ] Adding another provider page takes one entry in the app and one in the playground's scripts. The tests and the
      smoke test read their packages from those entries, not from lists of their own.
- [ ] The smoke test fails if the tab requests any package that the gallery only shows, `omniauth-github` included.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The gallery's README covers the new page.
