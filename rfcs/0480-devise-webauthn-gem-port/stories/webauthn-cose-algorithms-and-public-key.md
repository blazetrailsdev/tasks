---
title: "COSE algorithms and `PublicKey`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-cose-okp-and-rsa-keys"
  - "webauthn-configuration-and-encoders"
  - "ruby-compat-openssl-native-verify"
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-cose-algorithms-and-public-key"
blocked-by: null
---

## Context

`PublicKey` (`lib/webauthn/public_key.rb`) reads a COSE key, or an old raw 65-byte point, and verifies with
`COSE::Algorithm#verify` (`cose/algorithm*.rb`, `lib/cose/rsapkcs1_algorithm.rb`). ruby-compat's `OpenSSL` checks the signature. The
few lines of `openssl-signature_algorithm` these files call are folded in. `attestation_statement/fido_u2f/public_key.rb`, which
tells the raw point apart, lands here too.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 13 examples of `public_key_spec.rb` pass.
- [ ] ES256, ES384, ES512, ES256K, PS256, PS384, PS512, RS256, RS384, RS512, RS1 and EdDSA each accept a good signature and refuse a wrong one.
- [ ] ES256 with a P-384 key is refused, and a test fails without the curve check.
- [ ] A malformed ECDSA signature raises `PKeyError`, as in the gem. EdDSA returns `false`.
- [ ] An unknown algorithm raises `UnsupportedAlgorithm`, and `verify` is synchronous.
