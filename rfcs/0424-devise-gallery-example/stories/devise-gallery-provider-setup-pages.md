---
title: "devise-gallery: setup pages for omniauth-oauth2 and omniauth-openid"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["omniauth-oauth2", "omniauth-openid"]
deps: ["devise-gallery-loads-every-plugin", "playground-boots-devise"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11916
claim: "2026-12-27T01:38:27Z"
assignee: "devise-gallery-demo-lock-lookup-under-demo"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. Neither has a live demo. `packages/omniauth-oauth2/README.md` and
`packages/omniauth-openid/README.md` have the code to start from.

Neither package runs in the playground. `@blazetrails/omniauth-openid` imports npm `openid`
2.0.19, which requires Node's `fs` and `crypto` when it loads. The pages need the code to be
type-checked, not run.

## Acceptance criteria

- [ ] The index lists both as ported, marked "needs a provider".
- [ ] The omniauth-oauth2 page shows a complete provider strategy, the Devise
      configuration, and where the client ID and secret come from.
- [ ] The omniauth-openid page shows its configuration and says it is OpenID 2.0, not
      OpenID Connect.
- [ ] Each page says why there is no live demo.
- [ ] The code shown is type-checked, not only text in a template. It lives outside the
      autoload paths, and the app never imports it. It has a type check
      of its own in CI, because the app builds with `--no-check` until
      `devise-gallery-type-checks`.
- [ ] Both packages are in `package.json` and out of the gallery's package list in the
      playground. The editor's type checker gets their declarations without their code.
- [ ] Both pages open in a tab, and no chunk of either package is requested.
