---
title: "Shared response checks and `AuthenticatorAttestationResponse`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-fake-client"
  - "webauthn-none-attestation"
  - "ruby-compat-openssl-certificate-readers"
deps-rfc: []
est-loc: 700
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-attestation-response"
blocked-by: null
---

## Context

`authenticator_response.rb:28-56` fixes the check order: type, challenge, origin, top origin,
authenticator data, RP ID, user presence, user verification, backup flags. The first failure raises
`WebAuthn::<Item>VerificationError`. Attestation adds three checks (`authenticator_attestation_response.rb:44-54`):
attested credential data, attestation statement and credential ID length. `spec_helper.rb`'s `create_credential` lands here.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] `authenticator_attestation_response_spec.rb:1-155,532-657,933-1082` passes: origin, backup flags, RP ID, user presence, user verification, attested credential data and credential ID length.
- [ ] With `verify_attestation_statement` off, a `none` response with a non-empty statement is accepted. With it on, it is refused. Lines 1083-1123 test this with a `fido-u2f` response, so they pass in that format's story.
- [ ] A response with several faults raises the error for the first one in the gem's order.
- [ ] `verify` and `valid?` are synchronous.
- [ ] Two allowed origins with no `rp_id` are refused.
- [ ] `expected_origin` takes an array or a Set, not a String, so an origin is never matched as a substring.
- [ ] Until `webauthn-top-origin-checks` lands, turning `verify_cross_origin` on raises.
