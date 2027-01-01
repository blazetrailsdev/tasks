---
title: "devise-suite: the generator writes a table of provider logins and its callback"
status: draft
updated: 2027-01-01
rfc: "0000-devise-suite"
cluster: setup
packages: ["devise-suite"]
deps: ["devise-suite-install-generator", "devise-gallery-everything-identities"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The RFC's Design § 3. One model can use any number of providers, and the usual `provider` and `uid` columns
remember one. `devise-gallery-everything-identities` has the table, the callback and the linking page to start
from.

## Acceptance criteria

- [ ] When the model is `omniauthable`, the generator writes the `identities` model and migration, the callback
      and the page that links and unlinks providers.
- [ ] The callback has one method for each configured provider, and follows every rule in the RFC's Design § 3.
      Each rule has a test in the generated app.
- [ ] A test app links two mocked providers to one user and signs in with each.
- [ ] A new login whose email belongs to another account does not sign in to it. The generated app has a test
      for that.
- [ ] On a model that already has `provider` and `uid`, the migration copies them into `identities`.
