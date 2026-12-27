---
title: "devise-gallery: magic-link sign-in"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-passwordless"]
deps: ["devise-gallery-loads-every-plugin", "playground-boots-devise"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11916
claim: "2026-12-27T01:38:27Z"
assignee: "devise-gallery-demo-lock-lookup-under-demo"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2. `Member` uses `devise/passwordless/sessions`. The gem's README has the views
to change: no password fields on the sign-in, sign-up or edit pages. The message's view is
not shipped by the package; its install generator writes it.

## Acceptance criteria

- [ ] Sign-up and sign-in need only an email. The message opens and its link signs the
      member in.
- [ ] `Member` views have no password field, and other scopes' views are unchanged.
- [ ] A changed or expired link is refused with the gem's message. A demo button makes a
      link that has already expired.
- [ ] The page explains the two tokenizers and that a link can be used more than once by
      default.
- [ ] "Remember me" is carried through the link.
- [ ] `filterParameters` includes `token`, so the log hides it and the gem does not warn.
- [ ] Integration tests cover sign-up, sign-in, an unknown email and an expired link.
