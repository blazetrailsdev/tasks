---
title: "devise-invitable, devise-passwordless and devise-security: public types for their model and controller members"
status: draft
updated: 2026-12-24
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-invitable", "devise-passwordless", "devise-security"]
deps: ["devise-model-modules-have-no-public-types"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 9. RFC 0385 types Devise's own modules in
`devise-model-modules-have-no-public-types`. The plugin packages add members that story
does not cover: `inviteBang`, `acceptInvitationBang`, `sendMagicLink`,
`encodePasswordlessToken`, `needChangePasswordBang`, `updateUniqueSessionIdBang`,
`generateParanoidCode` and others, and controller methods such as
`afterInvitePathFor` and `afterMagicLinkSentPathFor`.

## Acceptance criteria

- [ ] Each package exports one interface per model module, in the shape Devise's story
      settles on.
- [ ] Importing a package types its controller and view helpers.
- [ ] Members keep one definition: the packages' own tests use the public interfaces
      instead of private copies.
- [ ] A type test in each package fails without the change.
