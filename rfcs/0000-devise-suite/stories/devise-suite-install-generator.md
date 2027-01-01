---
title: "devise-suite: generate the model, config and sign-in page"
status: draft
updated: 2027-01-01
rfc: "0000-devise-suite"
cluster: setup
packages: ["devise-suite"]
deps: ["devise-suite-second-factor-guard", "devise-gallery-everything-sign-in"]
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

The RFC's Design § 3. Each plugin has its own install generator
(`packages/devise-security/lib/generators/`, `packages/devise-webauthn/lib/generators/`), and none knows about the
others. Followed one by one, their READMEs lead to `databaseAuthenticatable` beside
`twoFactorAuthenticatable`. `devise-gallery-everything-sign-in` has the pages to start from.

## Acceptance criteria

- [ ] `trails generate devise:suite:install User` offers the installed plugins and writes the modules, a
      migration, the initializer settings, an OmniAuth callback that passes the event, and a sign-in page.
- [ ] The result passes the boot check with no rule accepted.
- [ ] Running it on a model that already has `devise` modules changes only what is missing, and says what it
      removed and why.
- [ ] The 24-step flow passes in an app made by `trails new` and this generator, with no edits.
- [ ] The generated files type-check.
