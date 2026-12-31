---
title: "`Configuration`, `RelyingParty` settings, encoders and `ClientData`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-package-setup"
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-configuration-and-encoders"
blocked-by: null
---

## Context

`configuration.rb`, `encoder.rb`, `encoders.rb`, `json_serializer.rb`, `client_data.rb`, `WebAuthn.generate_user_id` and `RelyingParty`'s attributes (`relying_party.rb:18-105`).
`allowed_origins=` wraps a String in an Array with a warning, and keeps a Set. `Configuration` delegates `encoder=`, which
`RelyingParty` does not define.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 21 examples of `relying_party_spec.rb:139-305` pass, and the 14 of `webauthn_spec.rb` except its two option builders.
- [ ] Defaults match: ES256, PS256 and RS256, and a timeout of 300,000 ms.
- [ ] An unknown attestation finder raises as in the gem.
- [ ] Bad base64 raises the same error class as the gem's encoder.
- [ ] `generate_user_id` and its alias `generate_user_handle` return 64 random bytes in the configured encoding.
- [ ] `ClientData` reads the type, challenge, origins and hash, and decodes with the standard encoder.
