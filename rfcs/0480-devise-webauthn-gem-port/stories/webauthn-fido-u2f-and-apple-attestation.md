---
title: "`fido-u2f` and `apple` attestation, and `U2fMigrator`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - webauthn
deps:
  - "webauthn-packed-attestation"
  - "webauthn-assertion-response"
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-fido-u2f-and-apple-attestation"
blocked-by: null
---

## Context

`attestation_statement/{fido_u2f,apple}.rb` and `u2f_migrator.rb`, which turns an old U2F registration into
a WebAuthn credential. Apple's root certificate is in the source.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The 11, 3 and 5 examples of the three specs pass, with the matching cases of the response spec.
- [ ] `authenticator_attestation_response_spec.rb:1083-1123` passes: `verify_attestation_statement` on and off.
- [ ] `apple` accepts only a chain to the embedded root unless the app supplies others.
- [ ] `authenticator_assertion_response_spec.rb:604-632` passes: a migrated U2F credential verifies an assertion when the FIDO AppID is given as `rp_id`.
