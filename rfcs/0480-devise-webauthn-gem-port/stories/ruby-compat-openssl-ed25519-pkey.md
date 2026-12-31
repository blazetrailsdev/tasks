---
title: "ruby-compat: Ed25519 keys in `OpenSSL::PKey`"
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
assignee: "ruby-compat-openssl-ed25519-pkey"
blocked-by: null
---

## Context

`OpenSSL.PKey.read` throws a `TypeError` on an Ed25519 key (checked at runtime), and there is no
`PKey.generate_key`. The port needs both: `COSE::Key::OKP#to_pkey` and `.from_pkey`, the EdDSA branch of
`FakeAuthenticator` (`fake_authenticator.rb:121-122`), and devise-webauthn's browser test helper
(`lib/devise/webauthn/test/authenticator_helpers.rb:29-32`), which makes every credential with Ed25519.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] `PKey.generateKey("ED25519")` and `PKey.read` of public and private DER and PEM return a key, with `oid` as `ED25519`.
- [ ] `publicToDer`, `privateToDer`, `sign` and `verify` match MRI 3.3 output for one fixed key.
- [ ] `privateToDer` on a public key raises `PKeyError`, which `COSE::Key::OKP.from_pkey` rescues.
- [ ] An unsupported key type raises `PKeyError`, not a `TypeError`.
