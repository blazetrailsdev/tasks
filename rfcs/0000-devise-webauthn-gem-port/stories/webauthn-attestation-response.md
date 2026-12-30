---
title: "Shared response checks and `AuthenticatorAttestationResponse` with `none`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-fake-client"
  - "ruby-compat-openssl-certificate-readers"
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`authenticator_response.rb:28-56` fixes the check order: type, challenge, origin, top origin,
authenticator data, RP ID, user presence, user verification, backup flags. The first failure raises
`WebAuthn::<Item>VerificationError`. Attestation adds three checks (`authenticator_attestation_response.rb:44-54`).
This story also ports `AttestationObject`, `AttestationStatement.from` and `None`.

RFC sections: § 3 to § 6.

## Acceptance criteria

- [ ] `none_spec.rb` (4 examples) and `authenticator_attestation_response_spec.rb:1-155,532-657` pass.
- [ ] A response with several faults raises the error for the first one in the gem's order.
- [ ] `verify_item` awaits its check, and a test for each async check fails without the `await`.
- [ ] Two allowed origins with no `rp_id` are refused.
- [ ] `expected_origin` takes an array or a Set, not a String, so an origin is never matched as a substring.
- [ ] A format not ported yet raises `FormatNotSupportedError`, naming the format.
