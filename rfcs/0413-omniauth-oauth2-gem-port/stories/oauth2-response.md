---
title: "Port OAuth2::Response and the Error spec"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps: ["oauth2-package-setup"]
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

Split out of RFC 0413 by `oauth2-vendor-sources`, which measured the test suites. `vendor/oauth2/v2.1.0/lib/oauth2/response.rb`
(95 code lines) and `vendor/oauth2/v2.1.0/spec/oauth2/response_spec.rb:1-343`. `OAuth2::Error` is
already in `packages/oauth2/lib/error.ts`; its spec (`vendor/oauth2/v2.1.0/spec/oauth2/error_spec.rb`,
512 lines) builds every subject from a `Response`, so it moves here. The examples
from `response_spec.rb:343` on need `SnakyHash::Serializer` and belong to
`oauth2-snaky-hash-serializer`.

## Acceptance criteria

- [ ] `Response#parsed` handles JSON, form-encoded, text and XML bodies, and `register_parser` works.
- [ ] Open question 2 of the RFC (the `:xml` parser) is resolved in the RFC.
- [ ] `error_spec.rb` and `response_spec.rb:1-343` pass under their upstream names.
- [ ] The `oauth2-response` rows leave `packages/oauth2/parity.config.ts`.
