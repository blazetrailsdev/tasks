---
title: "`RelyingParty#verify_registration` and `#verify_authentication`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-credential-with-assertion"
deps-rfc: []
est-loc: 550
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-relying-party-verification"
blocked-by: null
---

## Context

`relying_party.rb:114-151`. devise-webauthn does not call these; apps with several relying parties do.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 14 examples of `relying_party_spec.rb:30-138,306-621` pass.
- [ ] `verify_authentication` is async, because its block loads the stored credential. Nothing else in the package is.
- [ ] A credential registered with one relying party is refused by another.
