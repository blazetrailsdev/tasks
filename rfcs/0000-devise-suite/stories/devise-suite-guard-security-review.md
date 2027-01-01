---
title: "devise-suite: a security review of the guard before the package is published"
status: draft
updated: 2027-01-01
rfc: "0000-devise-suite"
cluster: guard
packages: ["devise-suite"]
deps: ["devise-suite-guard-asks-for-the-second-factor"]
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

The guard is security code of our own, with no upstream to compare with. Its prototype was tested in the
`devise-plugins` audit and not reviewed. An app that turns it on will rely on it.

## Acceptance criteria

- [ ] Someone other than the guard's author reviews it and tries to get in without the second factor. They try
      at least: two scopes in one request, JSON and HTTP Basic sign-in, `bypassSignIn`, `skipStorage`, a
      session kept from before the second factor was turned on, a custom strategy, a half-finished sign-in
      used from another browser or after it expired, and changing the password or email while signed in.
- [ ] Each way in that is found is fixed with a test, or documented with a reason.
- [ ] The README says what the guard does not cover.
- [ ] `"private": true` comes out of `package.json` only after the operator accepts the review.
