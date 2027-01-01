---
title: "Tests for the attacks upstream does not cover"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-close
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-second-factor-sign-in"
  - "devise-webauthn-security-key-management"
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:41Z"
assignee: "devise-webauthn-security-regression-tests"
blocked-by: null
---

## Context

RFC § 7 lists what no upstream test covers. These are trails-only tests and go in the package's trails test files.

RFC sections: § 7 and § 8.

## Acceptance criteria

- [ ] For both strategies: wrong origin, wrong RP ID, wrong signature, old sign count, and a locked user are refused.
- [ ] Two requests with one `:cache` challenge at the same time sign in once.
- [ ] A replayed session cookie with a zero-count credential is shown to work with `:session` and to be refused with `:cache`.
- [ ] Malformed credentials (bad JSON, base64, CBOR, type, id and ECDSA signature) never sign in, and each result matches Open question 4.
- [ ] Sign-in after a password reset is shown to skip the second factor, as upstream.
- [ ] If Open question 4 keeps the 500, the PR body has the text of an upstream issue for it, for the operator to send.
