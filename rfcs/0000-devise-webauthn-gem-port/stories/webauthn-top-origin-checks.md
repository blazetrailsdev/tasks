---
title: "Cross-origin frames: `verify_cross_origin` and `allowed_top_origins`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-assertion-response"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`authenticator_response.rb` checks `topOrigin` only when the relying party sets `verify_cross_origin`. Two spec tables cover it, one for
registration (`authenticator_attestation_response_spec.rb:658-932`) and one for sign-in
(`authenticator_assertion_response_spec.rb:329-602`), with 30 uses of the shared examples each.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] Both tables pass, 60 uses in all.
- [ ] With the setting off, `crossOrigin` and `topOrigin` are ignored, as in the gem.
- [ ] `TopOriginVerificationError` is raised after the origin check and before authenticator data.
