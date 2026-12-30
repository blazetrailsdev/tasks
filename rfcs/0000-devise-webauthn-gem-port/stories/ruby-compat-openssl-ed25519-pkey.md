---
title: "ruby-compat: Ed25519 keys in `OpenSSL::PKey`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - ruby-compat
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`OpenSSL.PKey.read` throws a `TypeError` on an Ed25519 key (checked at runtime), and there is no
`PKey.generate_key`. The port needs both: `COSE::Key::OKP#to_pkey` and `.from_pkey`, the EdDSA branch of
`FakeAuthenticator` (`fake_authenticator.rb:121-122`), and devise-webauthn's browser test helper
(`lib/devise/webauthn/test/authenticator_helpers.rb:29-32`), which makes every credential with Ed25519.

RFC sections: § 1, § 5 and § 6.

## Acceptance criteria

- [ ] `PKey.generateKey("ED25519")` and `PKey.read` of public and private DER and PEM return a key, with `oid` as `ED25519`.
- [ ] `publicToDer`, `privateToDer`, `sign` and `verify` match MRI 3.3 output for one fixed key.
- [ ] `privateToDer` on a public key raises `PKeyError`, which `COSE::Key::OKP.from_pkey` rescues.
- [ ] An unsupported key type raises `PKeyError`, not a `TypeError`.
