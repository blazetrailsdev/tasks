---
title: "JSON API flows and sign-in without a session"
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
est-loc: 350
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:11Z"
assignee: "devise-webauthn-json-api-tests"
blocked-by: null
---

## Context

`spec/api` runs the flows as a native app would: the `:cache` store, no session, and the two-factor token in the body.

RFC sections: § 7 and § 8.

## Acceptance criteria

- [ ] The 11 examples of `api_client_spec.rb` pass.
- [ ] The token is accepted only from the body, not the query string, and only when the session is skipped.
- [ ] The controllers load under an `ActionController.API` parent.
