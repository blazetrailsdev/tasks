---
title: "devise-i18n: mount OmniAuth in the spec fake app and port the views_spec OmniAuth arm"
status: draft
updated: 2026-12-16
rfc: "0000-devise-i18n-gem-port"
cluster: devise-i18n-tests
packages: ["devise-i18n"]
deps: ["devise-i18n-specs", "devise-omniauth"]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`spec/support/fake_app.rb` mounts `OmniAuth::Builder` with
`provider :twitter` and its views render the omniauthable link in
`devise/shared/_links`. RFC Open question 4: `devise-i18n-specs` omits the
middleware until devise's `devise-omniauth` story (the
`0273-devise-gem-port` RFC, currently blocked) lands.

## Acceptance criteria

- [ ] The fake app mounts `OmniAuth::Builder` as upstream does.
- [ ] The `views_spec.rb` examples that render the OmniAuth link pass for
      every locale.
