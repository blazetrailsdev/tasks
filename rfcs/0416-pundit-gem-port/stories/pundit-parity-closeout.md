---
title: "Prove Pundit in a real app and close its parity"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-close
packages: ["pundit"]
deps:
  [
    "pundit-generators-and-trailtie",
    "generated-app-lints-unawaited-promises",
    "views-reject-a-promise-used-as-a-condition",
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:29Z"
assignee: "pundit-parity-closeout"
blocked-by: null
closed-reason: null
---

## Context

RFC § Verification. The upstream specs use a stand-in controller, so nothing yet
runs Pundit through routing, callbacks, views and ActiveRecord together.

## Acceptance criteria

- [ ] `pnpm parity:api --package pundit` is 100% with no `unportedFiles` row, and
      `pnpm parity:test --package pundit` is 155 of 155 with no skips.
- [ ] A test in a booted trails app with a dynamic `:action` route covers:
  - an async predicate that loads an association and answers `false` gives a 403
    through `rescueResponses`
  - `GET /posts/authorize` and `GET /posts/skipAuthorization` find no action
  - `policyScope(Post).where(...)` runs one query
  - `afterAction(":verifyAuthorized")` raises for an action that forgot
  - `GET /posts/punditUser` finds no action when `ApplicationController`
    overrides it
  - a view shows a link only when `await policy(post).isEdit()` is true
- [ ] The README covers naming, `await` in controllers and views, the lint rules,
      how to type `policy`, reserved action names, and why `resolve()` must not
      be `async`. It opens with the `await` rule.
