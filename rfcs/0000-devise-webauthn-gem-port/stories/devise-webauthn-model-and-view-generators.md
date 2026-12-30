---
title: "Migration, model, view and controller generators"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: devise-webauthn-app
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-views-and-helpers"
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`webauthn_credential_model`, `webauthn_id`, `views` and `controllers`, all under `devise:webauthn`.

RFC sections: § 6.

## Acceptance criteria

- [ ] The 5, 2, 3 and 4 examples of the four specs pass.
- [ ] The migration includes `discoverable` and `uv_initialized`, and `sign_count` with `limit: 8`.
- [ ] File names and generator names are kebab-case.
