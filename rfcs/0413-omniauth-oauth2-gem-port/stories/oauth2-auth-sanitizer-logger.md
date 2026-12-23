---
title: "Port Auth::Sanitizer.sanitize, ValueSanitizer and SanitizedLogger"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps: ["oauth2-package-setup"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11747
claim: "2026-12-23T10:44:30Z"
assignee: "oauth2-auth-sanitizer-logger"
blocked-by: null
closed-reason: null
---

## Context

`packages/oauth2/lib/auth-sanitizer/` ports `core.rb`,
`thing_filter.rb` and `filtered_attributes.rb`. Not ported: `Sanitizer.sanitize`
(`vendor/auth-sanitizer/v0.2.7/lib/auth/sanitizer/core.rb`), `vendor/auth-sanitizer/v0.2.7/lib/auth/sanitizer/value_sanitizer.rb` and
`vendor/auth-sanitizer/v0.2.7/lib/auth/sanitizer/sanitized_logger.rb`, and the specs under `vendor/auth-sanitizer/v0.2.7/spec/auth/`
(filtered_attributes 154 code lines, sanitized_logger 222, thing_filter 51,
sanitizer 110). oauth2 repeats two of them in
`vendor/oauth2/v2.1.0/spec/auth/sanitizer/thing_filter_spec.rb` and
`vendor/oauth2/v2.1.0/spec/oauth2/auth_sanitizer_spec.rb`.

## Acceptance criteria

- [ ] The three are ported. `ValueSanitizer` also filters the camelCase spelling of a key (`clientSecret` for `client_secret`), as `FilteredAttributes#redactInspectedValues` does.
- [ ] The specs above pass. An example that asserts on `AnonymousLoader` or on string mutation is skipped with its reason.
- [ ] The `oauth2-auth-sanitizer-logger` rows leave `packages/oauth2/parity.config.ts`.
