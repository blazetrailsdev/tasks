---
title: "devise-suite: the package, and a boot check for unsafe module combinations"
status: draft
updated: 2027-01-01
rfc: "0490-devise-suite"
cluster: check
packages: ["devise-suite"]
deps: ["devise-gallery-everything-account"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The RFC's Design § 1 and § 4. `Devise.mappings` holds every scope and its modules, and
reading it draws the routes (`packages/devise/lib/devise.ts:323-326`). Nothing checks those modules together
today. In development the routes are otherwise drawn on the first request
(`packages/trailties/lib/application/finisher.ts:283`), so the check must read the mappings itself.

The package has no upstream gem. Its public names have no Ruby counterpart to follow.

## Acceptance criteria

- [ ] `@blazetrails/devise-suite` exists, with the plugins as optional peers. Importing it loads none of them.
- [ ] Its `package.json` has `"private": true` until `devise-suite-security-review` is done.
- [ ] The 6 rules in the RFC's table run at boot for every mapping, with the levels given there.
- [ ] In an app with lazy routes and `eagerLoad` off, an error stops the boot, before any request.
- [ ] Under `trails generate` and `trails destroy` an error is printed and the boot goes on.
- [ ] An error names the model, the modules and the fix. A warning goes to the app's log.
- [ ] An app can accept one rule for one scope in config. An unknown rule name raises.
- [ ] Each rule has a test that trips it and one that does not, in a booted app.
- [ ] The guard rule reads four ways in: magic links, OmniAuth, invitations, and a password reset that signs in.
      Until the guard exists, an app meets the rule only by accepting it.
