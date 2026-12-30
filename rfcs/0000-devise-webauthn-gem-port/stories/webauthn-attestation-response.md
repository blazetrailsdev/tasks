---
title: "`AuthenticatorAttestationResponse`, `none` attestation and the shared checks"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-fake-client"
  - "webauthn-configuration-and-options"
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
This story also ports `AttestationStatement.from` and `Base`.

## Acceptance criteria

- [ ] `none_spec.rb` passes, and so do the cases of `authenticator_attestation_response_spec.rb` that need no other format.
- [ ] A response with several faults raises the error for the first one in the gem's order.
- [ ] `verify_item` awaits its check, and a test for each async check fails without the `await`.
- [ ] Two allowed origins with no `rp_id` are refused.
- [ ] `expected_origin` takes an array only, so an origin is never matched as a substring.
- [ ] A format not ported yet raises `FormatNotSupportedError`, naming the format. With no trusted roots, a certificate is refused.
