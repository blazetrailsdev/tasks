---
title: "Views, form helpers and locale"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-models"
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:47Z"
assignee: "devise-webauthn-views-and-helpers"
blocked-by: null
---

## Context

Four views, `credentials_helper.rb` and `en.yml`. The controller stories need them: their specs render `new`, and
`passkey_authentication_spec.rb` opens the sign-in page, whose view in `spec/internal` calls `login_with_passkey_form_for`.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 12 examples of `credentials_helper_spec.rb` pass.
- [ ] The four views and the `spec/internal` views render, and their forms name the right URLs.
- [ ] The form field uses the spelling chosen in Open question 3.
- [ ] Every string comes from the locale file.
