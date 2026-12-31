---
title: "`FakeAuthenticator` and `FakeClient`"
status: draft
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-authenticator-data"
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`fake_client.rb`, `fake_authenticator.rb` and `fake_authenticator/attestation_object.rb` (397 lines) ship in the gem. Its own
specs, devise-webauthn's request specs and apps all sign with them.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 3 examples of `fake_client_spec.rb` pass.
- [ ] It is exported as `@blazetrails/webauthn/fake-client`, as Ruby requires it on its own path, and the main entry does not load it.
- [ ] A cross-check test feeds a registration and an assertion to `@simplewebauthn/server`, a dev dependency, which accepts both.
