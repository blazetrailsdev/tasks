---
title: "devise-gallery: a setup page for omniauth-gitlab"
status: in-progress
updated: 2026-12-28
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-gitlab"]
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

RFC § Design 7. `@blazetrails/omniauth-gitlab` landed in trails#11908 (RFC 0450). Its README has the setup to start
from. With this app's Devise routes the callback URL is `/users/auth/gitlab/callback`.

The page follows `devise-gallery-github-setup-page`, which makes a provider page one entry in the app and one in the
playground's scripts.

## Acceptance criteria

- [ ] The index lists `omniauth-gitlab` under "Needs a provider", with a GitLab setup page.
- [ ] The page shows a complete `config.omniauth("gitlab", …)` with the `read_user` scope, and where to create the
      application and get its ID and secret.
- [ ] It shows the change for a self-hosted server, `clientOptions.site`, and says that the server's administrator
      then decides which addresses `info.email` can hold.
- [ ] It says what the callbacks controller's `gitlab()` method does with `auth.uid` and `auth.info.email`.
- [ ] The page says why there is no live demo.
- [ ] The code is in `providers/`, is type-checked by `pnpm typecheck`, and is never imported by the app. The
      package is in `package.json`, and out of the gallery's package list in the playground.
- [ ] The page opens in a playground tab without requesting the package, and the smoke test covers it.
- [ ] The gallery's README covers the new page.
