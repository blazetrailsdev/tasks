---
title: "`android-key` attestation"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - webauthn
deps:
  - "port-android-key-attestation"
  - "webauthn-packed-attestation"
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`attestation_statement/android_key.rb`, over the ported gem.

RFC sections: § 3 to § 5, and § 9 for counts.

## Acceptance criteria

- [ ] The 14 examples of `android_key_spec.rb` and the matching cases of the response spec pass.
- [ ] `matching_public_key?`, the challenge and the authorization lists are each checked, with a refusal test for each.
