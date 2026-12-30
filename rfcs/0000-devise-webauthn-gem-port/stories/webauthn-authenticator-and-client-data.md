---
title: "`AuthenticatorData`, `AttestedCredentialData` and `ClientData`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-cose-algorithms-and-public-key"
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The gem describes these with BinData records. The port reads the bytes with a `DataView` and keeps
the public fields and methods. The public key's length comes from the first CBOR item.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 16 and 3 examples of the two specs pass.
- [ ] Truncated data, a wrong credential length and extra bytes at the end are not `valid?`.
- [ ] Flags UP, UV, BE, BS, AT and ED read as in the gem, and `user_flagged?` is UP or UV.
- [ ] The stored public key is the raw bytes received, not re-encoded.
