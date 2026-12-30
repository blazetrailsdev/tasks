---
title: "Port `android_key_attestation` 0.3.0"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - android-key-attestation
deps:
  - "ruby-compat-openssl-certificate-readers"
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

A small gem (MIT, `402b4019db8488e6924076da163560ec9ae359cb`) that reads Android's key description from a
certificate extension and checks the chain to Google's root. Depends on Open question 4.

RFC sections: § 3 to § 5, and § 9 for counts.

## Acceptance criteria

- [ ] The package is pinned, enrolled and in `NOTICE`, and all 16 examples pass.
- [ ] Its error classes and messages match the gem's.
- [ ] The embedded Google root is copied byte for byte.
