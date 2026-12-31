---
title: "ruby-compat: signature checks through the platform's crypto"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-foundations
packages:
  - ruby-compat
deps:
  - "ruby-compat-openssl-ed25519-pkey"
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "ruby-compat-openssl-native-verify"
blocked-by: null
---

## Context

ruby-compat's elliptic-curve `verify` is JS bigint code: 64 to 390 ms per check in the survey, and it blocks the process.
Node's own synchronous `crypto.verify` took 0.2 ms for P-256. `CryptoAdapter` (`packages/ruby-compat/lib/crypto-adapter.ts`)
has `sign` but no `verify`.

RFC sections: § 1, § 4 and § 5.

## Acceptance criteria

- [ ] `CryptoAdapter` gains a sync `verify`, and `PKey.EC`, `PKey.RSA` (PKCS1 and PSS) and Ed25519 use it when the platform has it.
- [ ] The answers match MRI 3.3 for good, wrong and malformed signatures: a malformed ECDSA signature raises `PKeyError`, and RSA, PSS and Ed25519 return `false`.
- [ ] The JS code stays for platforms without it, and both run the same tests.
- [ ] A P-256 check takes under 5 ms, and the PR body gives the number.
