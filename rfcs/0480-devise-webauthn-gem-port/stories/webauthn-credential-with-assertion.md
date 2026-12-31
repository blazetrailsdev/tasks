---
title: "`Credential.from_get` and `PublicKeyCredentialWithAssertion`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-assertion-response"
  - "webauthn-credential-with-attestation"
deps-rfc: []
est-loc: 500
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-credential-with-assertion"
blocked-by: null
---

## Context

`public_key_credential_with_assertion.rb` and its 393-line spec. It passes the stored key, count and the `appid`
extension to the assertion response.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 3 `.from_get` examples of `credential_spec.rb` and the 18 of `public_key_credential_with_assertion_spec.rb` pass.
- [ ] `user_handle` is decoded, and is `null` when the browser sends none.
- [ ] A registration and sign-in made in Ruby with the gem's fake client verify on trails, from a committed fixture.
