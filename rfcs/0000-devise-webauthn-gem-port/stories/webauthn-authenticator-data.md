---
title: "`AuthenticatorData`, `AttestedCredentialData` and the fake that builds them"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-cose-algorithms-and-public-key"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The gem describes these with BinData records. The port reads the bytes with a `DataView` and keeps the public fields and
methods. The public key's length comes from the first CBOR item. `authenticator_data_spec.rb:7` builds its input with
`FakeAuthenticator::AuthenticatorData`, so `fake_authenticator/authenticator_data.rb` (156 lines) lands here too.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 16 and 3 examples of the two specs pass.
- [ ] Truncated data, a wrong credential length and extra bytes at the end are not `valid?`.
- [ ] Flags UP, UV, BE, BS, AT and ED read as in the gem, and `user_flagged?` is UP or UV.
- [ ] The stored public key is the raw bytes received, not re-encoded.
