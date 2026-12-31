---
title: "`android-key` attestation"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - webauthn
deps:
  - "port-android-key-attestation"
  - "webauthn-packed-attestation"
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-android-key-attestation"
blocked-by: null
---

## Context

`attestation_statement/android_key.rb`, over the ported gem.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The 14 examples of `android_key_spec.rb` and the matching cases of the response spec pass.
- [ ] `matching_public_key?`, the challenge and the authorization lists are each checked, with a refusal test for each.
