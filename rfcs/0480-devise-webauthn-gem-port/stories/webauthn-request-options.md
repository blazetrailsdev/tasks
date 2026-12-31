---
title: "Sign-in options"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-creation-options"
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-request-options"
blocked-by: null
---

## Context

`public_key_credential/request_options.rb`, the deprecated `credential_request_options.rb`, and
`RelyingParty#options_for_authentication`.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 13 examples of `request_options_spec.rb` and 4 of `credential_request_options_spec.rb` pass.
- [ ] `allowCredentials` is present and empty by default, and `rpId` is left out when it is not set.
- [ ] The option builders in `webauthn_spec.rb` pass.
