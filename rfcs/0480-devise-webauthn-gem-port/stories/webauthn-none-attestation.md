---
title: "`AttestationObject`, `AttestationStatement.from` and `none`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-authenticator-data"
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-none-attestation"
blocked-by: null
---

## Context

`None` subclasses `Base` and calls its `trustworthy?`, so `Base` is ported in two parts. This story has the constructor, the readers of the
statement, `trustworthy?` and the acceptable-types check. Certificates, chains, roots and signatures (`base.rb:66-79,104-162`) are in
`webauthn-packed-attestation`; until then, `trustworthy?` raises for a type that needs a root.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 4 examples of `none_spec.rb` pass.
- [ ] A format not ported yet raises `FormatNotSupportedError`, naming the format. For `android-safetynet` this is permanent.
- [ ] The 5 examples of `android_safetynet_spec.rb` and the 3 SafetyNet cases of the response spec carry a permanent skip.
