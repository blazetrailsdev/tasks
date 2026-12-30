---
title: "Cross-origin frames: `verify_cross_origin` and `allowed_top_origins`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-attestation-response"
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`authenticator_response.rb` checks `topOrigin` only when the relying party sets `verify_cross_origin`. Its spec is one long table of
cases (`authenticator_attestation_response_spec.rb:658-1123`). Until this story lands, turning the setting on raises.

RFC sections: § 3 to § 6.

## Acceptance criteria

- [ ] The spec's 45 uses of the shared examples and its own example pass.
- [ ] With the setting off, `crossOrigin` and `topOrigin` are ignored, as in the gem.
- [ ] `TopOriginVerificationError` is raised after the origin check and before authenticator data.
