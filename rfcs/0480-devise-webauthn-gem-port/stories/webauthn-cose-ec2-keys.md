---
title: "`COSE::Key`: base, curves and EC2 keys"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-package-setup"
  - "cbor-decoding"
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-cose-ec2-keys"
blocked-by: null
---

## Context

webauthn calls the `cose` gem's keys and algorithm lookups. They live in `packages/webauthn/lib/cose/` as a second
unit in the package's `parity.config.ts`, the way `packages/actionview` holds `rails-dom-testing`. This story
covers `cose/key.rb` and `cose/key/{base,curve,curve_key,ec2}.rb`, 323 Ruby lines and 354 of specs.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] `ec2_spec.rb` (14 examples) and `key_spec.rb` (11) pass, except cases for OKP, RSA and symmetric keys.
- [ ] The `cose` pin is vendored, and the files webauthn never loads are listed as unported with a reason.
- [ ] `P-256`, `P-384`, `P-521` and `secp256k1` convert to and from ruby-compat's `PKey.EC`.
