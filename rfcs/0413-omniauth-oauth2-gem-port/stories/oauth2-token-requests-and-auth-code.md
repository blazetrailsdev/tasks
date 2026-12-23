---
title: "Port AccessToken requests, refresh and revoke, and the AuthCode strategy"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps: ["oauth2-client-get-token"]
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

Split out of RFC 0413 by `oauth2-vendor-sources`, which measured the test suites. `vendor/oauth2/v2.1.0/lib/oauth2/access_token.rb` from `refresh` on (`refresh`, `revoke`, `request`
and the verb methods), `vendor/oauth2/v2.1.0/lib/oauth2/strategy/base.rb` and `auth_code.rb`, with
`vendor/oauth2/v2.1.0/spec/oauth2/access_token_spec.rb:895-1232` and
`vendor/oauth2/v2.1.0/spec/oauth2/strategy/auth_code_spec.rb`.

## Acceptance criteria

- [ ] `refresh` and its `refresh!` alias, `revoke`, `request`, the verb methods and the `:header`, `:query` and `:body` modes are ported.
- [ ] `client.auth_code.authorize_url` refuses a `client_secret` param (`auth_code.rb`, `assert_valid_params`).
- [ ] The matching examples pass.
