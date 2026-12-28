---
title: "devise-gallery: list config/routes.ts on the two-factor page"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 1
priority: null
pr: trails#11968
claim: "2026-12-27T23:38:33Z"
assignee: "classic-page-lists-the-unlocks-controller"
blocked-by: null
closed-reason: null
---

# devise-gallery: list config/routes.ts on the two-factor page

## Context

Found in the review of trails#11956, which added `app/controllers/users/unlocks-controller.ts` to the two-factor page's "Files to read" list.

That list (`examples/devise-gallery/app/views/two-factor/show.html.tse:108-117`) does not name `config/routes.ts`, whose `deviseFor("two_factor_users", { controllers: { sessions: "two_factor_users/sessions", unlocks: "users/unlocks" } })` sends requests to both listed controllers. Someone who copies only the listed files gets controllers that nothing routes to. The classic account page already lists `config/routes.ts` (`app/views/classic-account/show.html.tse:99`). The gallery has no Rails counterpart, so this is not a deviation.

`classic-page-lists-the-unlocks-controller` is the same kind of one-line change; ship the two together.

## Acceptance criteria

- [ ] The two-factor page's "Files to read" list links to `config/routes.ts`.
