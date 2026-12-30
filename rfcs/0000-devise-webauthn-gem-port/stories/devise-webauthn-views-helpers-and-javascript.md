---
title: "Views, form helpers, locale and the browser script"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: devise-webauthn-app
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-passkey-sign-in"
  - "devise-webauthn-passkey-registration"
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

Four views, `credentials_helper.rb`, `en.yml` and `app/assets/javascript/devise/webauthn.js`, 202 lines that define
`webauthn-create` and `webauthn-get`. Vite serves browser code in trails.

RFC sections: § 6.

## Acceptance criteria

- [ ] The 12 examples of `credentials_helper_spec.rb` pass.
- [ ] The script ships unchanged as `@blazetrails/devise-webauthn/webauthn.js`, with no dependency on the server code.
- [ ] The form field uses the spelling chosen in Open question 4, in the helper and the controllers.
- [ ] Every string comes from the locale file.
