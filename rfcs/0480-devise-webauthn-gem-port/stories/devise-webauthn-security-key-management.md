---
title: "Security key registration, removal and upgrade to a passkey"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-passkey-registration"
deps-rfc: []
est-loc: 700
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:37Z"
assignee: "devise-webauthn-security-key-management"
blocked-by: null
---

## Context

`second_factor_webauthn_credentials_controller.rb` and `security_key_registration_options_controller.rb`. A security key
becomes a passkey only if it is discoverable and had user verification when added.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 30 and 8 examples of the two specs pass.
- [ ] Upgrading needs both `discoverable` and `uv_initialized`.
- [ ] A response to the passkey options is refused here, and the reverse.
- [ ] A failed verification saves nothing, and a test fails without the `await` on the verify-and-save step (`second_factor_webauthn_credentials_controller.rb:61`).
- [ ] The `ensure` step is awaited, and a second request with the same response is refused.
- [ ] Removing the last key turns the second factor off, as upstream.
