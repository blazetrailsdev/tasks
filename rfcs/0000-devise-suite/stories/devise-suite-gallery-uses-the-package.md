---
title: "devise-gallery: the everything account uses devise-suite"
status: draft
updated: 2027-01-01
rfc: "0000-devise-suite"
cluster: setup
packages: ["devise-suite", "website"]
deps: ["devise-suite-guard-security-review", "devise-suite-generator-writes-provider-logins"]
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

`devise-gallery-everything-account` carries its own second-factor hook in
`examples/devise-gallery`. Once the package has it, two copies of the same security code would drift apart.

## Acceptance criteria

- [ ] The gallery deletes its own hook and second-step page and uses the package's. The account's tests pass unchanged.
- [ ] The gallery's other account types pass the boot check, or accept a rule with a reason.
- [ ] The playground still boots the gallery.
- [ ] The page and the README say which parts come from the package.
