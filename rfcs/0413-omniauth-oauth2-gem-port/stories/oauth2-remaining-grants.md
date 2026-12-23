---
title: "Port the remaining OAuth2 grants; close out parity"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps:
  - oauth2-token-requests-and-auth-code
  - oauth2-debug-logging
  - oauth2-snaky-hash-serializer
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

RFC § Rollout. No OmniAuth strategy reaches these, so they come after the
authorization code flow: `lib/oauth2/strategy/implicit.rb`, `password.rb`,
`client_credentials.rb` and `assertion.rb`, with their specs.

## Acceptance criteria

- [ ] The four grants are ported. `Assertion` signs with `@blazetrails/jwt`.
- [ ] `parity:api` is 100% for `oauth2`, and no row is left pointing at this RFC.
- [ ] The package has a README.
