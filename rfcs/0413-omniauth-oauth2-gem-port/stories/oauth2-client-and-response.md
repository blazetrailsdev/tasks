---
title: "Port OAuth2::Client requests, Authenticator and Response over fetch"
status: draft
updated: 2026-12-22
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps:
  - oauth2-package-setup
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2-3. `lib/oauth2/client.rb:50-187` (construction, URLs, `request`),
`:353-537` (request options, `execute_request`, redirects),
`lib/oauth2/authenticator.rb` and `lib/oauth2/response.rb`.

## Acceptance criteria

- [ ] The connection class over `fetch` provides only what `Client` calls, and
      `fetch` runs with `redirect: "manual"`.
- [ ] Redirect handling matches `client.rb:150-187` and `:474-531`: the limit,
      303 to GET, protocol-relative locations, and the cross-origin refusal. A
      test shows the `Authorization` header never reaches another origin.
- [ ] A refused connection raises `OAuth2::ConnectionError`, and a timeout raises
      `OAuth2::TimeoutError`.
- [ ] The four `auth_scheme` modes are ported.
- [ ] `Response#parsed` handles JSON, form-encoded, text and XML bodies, and
      `register_parser` works.
- [ ] Open questions 1 and 2 are resolved in the RFC.
