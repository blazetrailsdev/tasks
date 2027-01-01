---
title: "devise-suite: a security review of the guard and the generated code before it is published"
status: draft
updated: 2027-01-01
rfc: "0000-devise-suite"
cluster: setup
packages: ["devise-suite"]
deps:
  ["devise-suite-guard-asks-for-the-second-factor", "devise-suite-generator-writes-provider-logins"]
deps-rfc: []
est-loc: 200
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

The generator writes a provider callback and a page that links accounts. A mistake there lets one person take
over another's account, and the app then owns the code, so a later fix does not reach it.

## Acceptance criteria

- [ ] Someone other than the author reviews it and tries to get in without the second factor. They try
      at least: two scopes in one request, JSON and HTTP Basic sign-in, `bypassSignIn`, `skipStorage`, a
      session kept from before the second factor was turned on, a remember-me cookie from before the guard or
      the second factor was turned on, a custom strategy, a half-finished sign-in used from another browser or
      after it expired, and changing the password or email while signed in.
- [ ] They review the generated callback and linking page, and try to get into another user's account: with an
      email the provider did not verify, an email that already has an account, a login linked to someone else,
      and a link request the user did not start.
- [ ] Each way in that is found is fixed with a test, or documented with a reason.
- [ ] The README says what the guard does not cover.
- [ ] `"private": true` comes out of `package.json` only after the operator accepts the review.
