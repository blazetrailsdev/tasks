---
title: "`PublicKeyCredentialWithAssertion`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-assertion-response"
  - "webauthn-credential-with-attestation"
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`public_key_credential_with_assertion.rb` and its 393-line spec. It passes the stored key, count and the `appid`
extension to the assertion response.

RFC sections: § 3 to § 6.

## Acceptance criteria

- [ ] The 18 examples of the spec pass.
- [ ] `user_handle` is decoded, and is `null` when the browser sends none.
- [ ] A registration and sign-in made in Ruby with the gem's fake client verify on trails, from a committed fixture.
