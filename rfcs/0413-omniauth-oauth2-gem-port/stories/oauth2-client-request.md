---
title: "Port OAuth2::Client#request, its redirects and its error mapping"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps: ["oauth2-client-and-response", "oauth2-response"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

Split out of RFC 0413 by `oauth2-vendor-sources`, which measured the test suites. `vendor/oauth2/v2.1.0/lib/oauth2/client.rb:150-187`
(`request`) and `:353-531` (request options, `execute_request`, redirects), with
`vendor/oauth2/v2.1.0/spec/oauth2/client_spec.rb:581-1006`. It follows the construction half,
`oauth2-client-and-response`.

## Acceptance criteria

- [ ] Redirect handling matches `client.rb:150-187` and `:474-531`: the limit, 303 to GET, protocol-relative locations, and the cross-origin refusal. A test shows the `Authorization` header never reaches another origin.
- [ ] A refused connection raises `OAuth2::ConnectionError`, and a timeout raises `OAuth2::TimeoutError`.
- [ ] The matching examples of `client_spec.rb` pass.
