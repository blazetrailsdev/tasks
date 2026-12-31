---
title: "Registration options"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-cose-algorithms-and-public-key"
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-creation-options"
blocked-by: null
---

## Context

`public_key_credential/{options,creation_options,entity,rp_entity,user_entity}.rb`, the deprecated
`credential_creation_options.rb` and its entities, and `RelyingParty#options_for_registration`.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 13 examples of `creation_options_spec.rb` and 8 of `credential_creation_options_spec.rb` pass.
- [ ] JSON keys match the gem's exactly (`pubKeyCredParams`, `excludeCredentials`), and unset ones are left out.
- [ ] The challenge is 32 random bytes in the configured encoding.
- [ ] Algorithm names become COSE ids through `COSE::Algorithm.by_name` (`creation_options.rb:89`), and an unknown name raises, as in the gem.
