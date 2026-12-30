---
title: "`RelyingParty#verify_registration` and `#verify_authentication`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-credential-with-assertion"
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`relying_party.rb:114-151`. devise-webauthn does not call these; apps with several relying parties do.

RFC sections: § 3 to § 6.

## Acceptance criteria

- [ ] The 14 examples of `relying_party_spec.rb:30-138,306-621` pass.
- [ ] `verify_authentication` awaits its block, so the block may load the stored credential.
- [ ] A credential registered with one relying party is refused by another.
