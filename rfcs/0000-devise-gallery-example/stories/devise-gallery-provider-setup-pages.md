---
title: "devise-gallery: setup pages for omniauth-oauth2 and omniauth-openid"
status: draft
updated: 2026-12-24
rfc: "0000-devise-gallery-example"
cluster: gallery
packages: ["omniauth-oauth2", "omniauth-openid"]
deps: ["devise-gallery-loads-every-plugin"]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. Neither has a live demo. `packages/omniauth-oauth2/README.md` and
`packages/omniauth-openid/README.md` have the code to start from.

## Acceptance criteria

- [ ] The index lists both as ported, marked "needs a provider".
- [ ] The omniauth-oauth2 page shows a complete provider strategy, the Devise
      configuration, and where the client ID and secret come from.
- [ ] The omniauth-openid page shows its configuration and says it is OpenID 2.0, not
      OpenID Connect.
- [ ] Each page says why there is no live demo.
- [ ] The code shown is type-checked, not only text in a template.
