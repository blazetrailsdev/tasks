---
title: "CBOR, COSE algorithms and `PublicKey` over npm"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-cose-okp-and-rsa-keys"
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`PublicKey` (`lib/webauthn/public_key.rb`) reads a COSE key, or an old raw 65-byte point, and verifies with
`COSE::Algorithm#verify` (`cose/algorithm*.rb`, `lib/cose/rsapkcs1_algorithm.rb`). npm supplies CBOR decoding and
signature checks. RFC § 5 lists where it differs from the gem.

RFC sections: § 3 to § 6.

## Acceptance criteria

- [ ] The 13 examples of `public_key_spec.rb` pass.
- [ ] CBOR with bytes after the first item raises `CBOR::MalformedFormatError`.
- [ ] ES256 with a P-384 key is refused, and `compatible_key?` runs before any npm call. The test fails without that check.
- [ ] A corrupt signature gives `false`, not an npm error.
- [ ] ES256K verifies through ruby-compat, and an unknown algorithm raises `UnsupportedAlgorithm`.
- [ ] `verify` is async, and a test shows that removing its `await` in a caller makes a wrong signature pass.
