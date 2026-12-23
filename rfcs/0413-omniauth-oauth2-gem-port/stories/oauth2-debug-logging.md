---
title: "Port OAUTH_DEBUG logging and SanitizedLogFormatter"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps: ["oauth2-client-request", "oauth2-auth-sanitizer-logger"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

Split out of RFC 0413 by `oauth2-vendor-sources`, which measured the test suites. `vendor/oauth2/v2.1.0/lib/oauth2/sanitized_log_formatter.rb` (134 code lines) and
`oauth_debug_logging` (`vendor/oauth2/v2.1.0/lib/oauth2/client.rb:633-654`), with
`vendor/oauth2/v2.1.0/spec/oauth2/sanitized_log_formatter_spec.rb` and
`vendor/oauth2/v2.1.0/spec/oauth2/client_spec.rb:282-560`.

## Acceptance criteria

- [ ] `OAUTH_DEBUG` output is ported, and a test shows that tokens and secrets are filtered from it.
- [ ] The matching examples pass.
