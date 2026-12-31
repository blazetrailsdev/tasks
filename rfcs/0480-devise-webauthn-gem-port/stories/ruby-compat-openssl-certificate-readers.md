---
title: "ruby-compat: `OpenSSL.secure_compare` and the X509 and EC readers webauthn calls"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - ruby-compat
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "ruby-compat-openssl-certificate-readers"
blocked-by: null
---

## Context

webauthn calls five methods that `packages/ruby-compat/lib/openssl.ts` does not have (checked at
runtime): `OpenSSL.secure_compare` (challenge check, `authenticator_response.rb:85`),
`X509::Certificate#find_extension` and `#subject_key_identifier`, `X509::Extension#value_der`
(attestation certificates) and `PKey::EC#check_key`.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] All five exist under their Rails-style names, each checked against MRI 3.3 output.
- [ ] `secureCompare` hashes both sides first, as the Ruby method does, so different lengths are safe.
- [ ] `checkKey` raises `PKey.ECError` for a point that is not on the curve.
