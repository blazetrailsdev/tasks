---
title: "Port OAuth2::Client construction, its connection over fetch, and Authenticator"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps:
  - oauth2-package-setup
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

RFC § Design 2-3. `lib/oauth2/client.rb:50-148` (construction, connection, URLs)
and `:344-365` (`redirection_params`), and `lib/oauth2/authenticator.rb`, with
`spec/oauth2/client_spec.rb:1-281`, `:562-580`, `:1817-1894` and
`spec/oauth2/authenticator_spec.rb`. `Response` is `oauth2-response`, and
`Client#request` with its redirects is `oauth2-client-request`.

## Acceptance criteria

- [ ] The connection class over `fetch` provides only what `Client` calls, and
      `fetch` runs with `redirect: "manual"`.
- [ ] The four `auth_scheme` modes are ported.
- [ ] Open question 1 is resolved in the RFC.
- [ ] The matching examples of the gem's suite pass.
