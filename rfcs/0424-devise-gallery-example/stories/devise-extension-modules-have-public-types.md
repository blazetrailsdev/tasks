---
title: "devise-invitable and devise-security: public types for their model and controller members"
status: in-progress
updated: 2026-12-30
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-invitable", "devise-security"]
deps: ["devise-model-modules-have-no-public-types"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12059
claim: "2026-12-30T03:38:59Z"
assignee: "devise-extension-modules-have-public-types"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 9. RFC 0385 types Devise's own modules in
`devise-model-modules-have-no-public-types`. The plugin packages add members that story
does not cover: `inviteBang`, `acceptInvitationBang`, `needChangePasswordBang`, `updateUniqueSessionIdBang`,
`generateParanoidCode` and others, and controller methods such as
`afterInvitePathFor`.

devise-passwordless is in `devise-passwordless-module-has-public-types`: the three packages
together are over the 1,000-line ceiling.

## Acceptance criteria

- [ ] Each package exports one interface per model module, in the shape Devise's story
      settles on.
- [ ] Importing a package types its controller and view helpers.
- [ ] Members keep one definition: the packages' own tests use the public interfaces
      instead of private copies.
- [ ] A type test in each package fails without the change.
