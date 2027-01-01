---
title: "Browser tests with Chromium's virtual authenticator"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-close
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-install-generators"
  - "ruby-compat-openssl-ed25519-pkey"
  - "devise-webauthn-second-factor-sign-in"
  - "devise-webauthn-security-key-management"
deps-rfc: []
est-loc: 500
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:44Z"
assignee: "devise-webauthn-system-tests"
blocked-by: null
---

## Context

Upstream uses Selenium's virtual authenticator (`lib/devise/webauthn/test/authenticator_helpers.rb`). Playwright reaches the same Chromium
feature through a CDP session (`WebAuthn.addVirtualAuthenticator`), which the survey checked. The helper is public in the gem.

RFC sections: § 7 and § 8.

## Acceptance criteria

- [ ] The 12 examples of the two system specs pass in Chromium.
- [ ] The helper ships as `@blazetrails/devise-webauthn/test/authenticator-helpers`, and Playwright is an optional peer.
- [ ] Cancelling the browser's prompt shows upstream's message and leaves the page usable.
