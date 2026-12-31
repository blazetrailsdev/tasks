---
title: "`COSE::Key`: OKP and RSA keys"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-cose-ec2-keys"
  - "ruby-compat-openssl-ed25519-pkey"
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-cose-okp-and-rsa-keys"
blocked-by: null
---

## Context

`cose/key/{okp,rsa}.rb`, 218 Ruby lines and 362 of specs. `Symmetric` is not ported: webauthn never makes one.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] `okp_spec.rb` (13 examples) and `rsa_spec.rb` (12) pass, and the OKP and RSA cases of `key_spec.rb`.
- [ ] Ed25519 and RSA keys convert to and from ruby-compat's `PKey`.
- [ ] A symmetric key raises the same error class as an unknown key type.
