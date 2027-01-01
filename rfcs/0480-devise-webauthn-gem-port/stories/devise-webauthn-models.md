---
title: "Model modules for passkeys and the second factor"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-package-setup"
  - "webauthn-configuration-and-encoders"
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:17Z"
assignee: "devise-webauthn-models"
blocked-by: null
---

## Context

`models/{passkey_authenticatable,webauthn_two_factor_authenticatable,webauthn_credential_authenticatable}.rb`:
associations, `webauthn_id`, `webauthn_user_name` and `second_factor_enabled?`. `ensure_webauthn_id!` calls `WebAuthn.generate_user_id`.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 5, 6, 3 and 1 examples of the four specs pass on all three databases.
- [ ] `second_factor_enabled?` is async, and every caller awaits it.
- [ ] `sign_count` reads back as a number, not a bigint, on each database.
