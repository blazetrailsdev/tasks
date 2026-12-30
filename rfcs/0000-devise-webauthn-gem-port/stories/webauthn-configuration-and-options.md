---
title: "Configuration, relying party, encoders and the options classes"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-package-setup"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`configuration.rb`, `relying_party.rb`, `encoder.rb`, `encoders.rb`, `json_serializer.rb` and
`public_key_credential/{options,creation_options,request_options,entity,rp_entity,user_entity}.rb`.
All of this is synchronous. `Configuration` delegates `encoder=`, which `RelyingParty` does not define.

## Acceptance criteria

- [ ] The 14 examples of `webauthn_spec.rb`, 26 of the two options specs, 8 of `credential_creation_options_spec.rb` and 4 of `credential_request_options_spec.rb` pass.
- [ ] JSON keys match the gem's exactly (`pubKeyCredParams`, `excludeCredentials`, `rpId`), and unset ones are left out.
- [ ] Defaults match: ES256, PS256 and RS256, a timeout of 300,000 ms, and 32-byte challenges.
- [ ] Bad base64 raises the same error class as the gem's encoder.
