---
title: "`fido-u2f` and `apple` attestation, and `U2fMigrator`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - webauthn
deps:
  - "webauthn-packed-attestation"
  - "webauthn-assertion-response"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`attestation_statement/{fido_u2f,apple}.rb` and `u2f_migrator.rb`, which turns an old U2F registration into
a WebAuthn credential. Apple's root certificate is in the source.

RFC sections: § 3 to § 5, and § 9 for counts.

## Acceptance criteria

- [ ] The 11, 3 and 5 examples of the three specs pass, with the matching cases of the response spec.
- [ ] `apple` accepts only a chain to the embedded root unless the app supplies others.
- [ ] A migrated U2F credential verifies an assertion that uses the `appid` extension.
