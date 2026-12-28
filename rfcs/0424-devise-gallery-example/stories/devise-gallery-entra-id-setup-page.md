---
title: "devise-gallery: a setup page for omniauth-entra-id"
status: in-progress
updated: 2026-12-28
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-entra-id"]
deps: ["devise-gallery-github-setup-page"]
deps-rfc: []
est-loc: 110
priority: null
pr: trails#11979
claim: "2026-12-28T14:36:43Z"
assignee: "devise-gallery-github-setup-page"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. `@blazetrails/omniauth-entra-id` landed in trails#11938 (RFC 0447). Its README has the setup to start
from. The provider is `entra_id`, so with this app's Devise routes the callback URL is `/users/auth/entra_id/callback`.

Two of the gem's behaviours make a careless setup unsafe, and the package's README records both:

- The default tenant, `common`, accepts every Microsoft tenant.
- `info.email` is the `email` claim as sent. A tenant's administrator can set an address the person does not own. The
  gem's README links to Microsoft's setting that removes unverified addresses, which older app registrations must
  turn on.

**The method's name.** Devise routes the callback to `#${provider}` (`packages/devise/lib/trails/routes.ts:373`), and
`methodForAction` (`packages/actionpack/lib/abstract-controller/base.ts:273`) looks for a method with exactly that
name. So the callbacks controller needs `entra_id()`, with the underscore, unless a test shows otherwise.

The page follows `devise-gallery-github-setup-page`, which makes a provider page one entry in the app and one in the
playground's scripts.

## Acceptance criteria

- [ ] The index lists `omniauth-entra-id` under "Needs a provider", with a Microsoft Entra ID setup page.
- [ ] The page shows a complete `config.omniauth("entra_id", …)` with a `tenantId`, and where to register the
      application and get its ID, secret and tenant.
- [ ] It names the method the callbacks controller needs, checked by running a callback with OmniAuth's test mode.
- [ ] It warns about `common`, and says never to match an existing account by `info.email`. `auth.uid`, the tenant
      and object IDs together, is what to keep.
- [ ] It mentions a certificate in place of the secret and a tenant per request, and links to the package's README
      for both.
- [ ] The page says why there is no live demo.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The page opens in a playground tab without requesting the package, and the smoke test covers it.
- [ ] The gallery's README covers the new page.
