---
title: "Port `android_key_attestation` 0.3.0"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - android-key-attestation
deps:
  - "ruby-compat-openssl-certificate-readers"
deps-rfc: []
est-loc: 500
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "port-android-key-attestation"
blocked-by: null
---

## Context

A small gem (MIT, `402b4019db8488e6924076da163560ec9ae359cb`) that reads Android's key description from a
certificate extension and checks the chain to Google's root. Depends on Open question 2.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The package is pinned, enrolled and in `NOTICE`, and all 16 examples pass.
- [ ] Its error classes and messages match the gem's.
- [ ] The embedded Google root is copied byte for byte.
