---
title: "devise-suite: the package, and a boot check for unsafe module combinations"
status: draft
updated: 2027-01-01
rfc: "0000-devise-suite"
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

The RFC's Design § 1 and § 4. Devise configures Warden once the routes are drawn
(`packages/devise/lib/trails/routes.ts:97`), when `Devise.mappings` holds every scope and its modules. Nothing
checks those modules together today.

The package has no upstream gem. Its public names have no Ruby counterpart to follow.

## Acceptance criteria

- [ ] `@blazetrails/devise-suite` exists, with the plugins as optional peers. Importing it loads none of them.
- [ ] Its `package.json` has `"private": true` until `devise-suite-guard-security-review` is done.
- [ ] The 6 rules in the RFC's table run at boot for every mapping, with the levels given there.
- [ ] An error names the model, the modules and the fix. A warning goes to the app's log.
- [ ] An app can accept one rule for one scope in config. An unknown rule name raises.
- [ ] Each rule has a test that trips it and one that does not, in a booted app.
- [ ] The guard rule reads four ways in: magic links, OmniAuth, invitations, and a password reset that signs in.
      Until the guard exists, an app meets the rule only by accepting it.
