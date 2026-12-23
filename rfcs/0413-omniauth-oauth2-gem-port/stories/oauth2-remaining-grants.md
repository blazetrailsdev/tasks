---
title: "Port the remaining OAuth2 grants and debug logging; close out parity"
status: ready
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps:
  - oauth2-token-requests-and-auth-code
  - oauth2-debug-logging
  - oauth2-snaky-hash-serializer
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Rollout. No OmniAuth strategy reaches these, so they come after the
authorization code flow: `lib/oauth2/strategy/implicit.rb`, `password.rb`,
`client_credentials.rb` and `assertion.rb`, `lib/oauth2/sanitized_log_formatter.rb`,
and `oauth_debug_logging` (`lib/oauth2/client.rb:633-654`).

## Acceptance criteria

- [ ] The four grants are ported. `Assertion` signs with `@blazetrails/jwt`.
- [ ] `OAUTH_DEBUG` output is ported, and a test shows that tokens and secrets are
      filtered from it.
- [ ] `parity:api` is 100% for `oauth2`, and no row is left pointing at this RFC.
- [ ] The package has a README.
