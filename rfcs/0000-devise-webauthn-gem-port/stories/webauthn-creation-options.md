---
title: "Registration options"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-configuration-and-encoders"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`public_key_credential/{options,creation_options,entity,rp_entity,user_entity}.rb`, the deprecated
`credential_creation_options.rb` and its entities, and `RelyingParty#options_for_registration`.

RFC sections: § 3 to § 6.

## Acceptance criteria

- [ ] The 13 examples of `creation_options_spec.rb` and 8 of `credential_creation_options_spec.rb` pass.
- [ ] JSON keys match the gem's exactly (`pubKeyCredParams`, `excludeCredentials`), and unset ones are left out.
- [ ] The challenge is 32 random bytes in the configured encoding.
- [ ] An algorithm npm or ruby-compat cannot verify is still accepted here, as in the gem, and refused at verification.
