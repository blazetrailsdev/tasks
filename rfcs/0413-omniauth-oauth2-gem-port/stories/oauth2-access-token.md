---
title: "Port OAuth2::AccessToken, the AuthCode strategy and Client#get_token"
status: draft
updated: 2026-12-22
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps:
  - oauth2-client-and-response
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

RFC § Design 3-4. `lib/oauth2/access_token.rb`, `lib/oauth2/strategy/base.rb`,
`lib/oauth2/strategy/auth_code.rb`, and `get_token`, `revoke_token` and the
`parse_response` family in `lib/oauth2/client.rb:213-270` and `:554-631`.

## Acceptance criteria

- [ ] `AccessToken` is ported, including `from_hash`, `from_kvform`, `refresh` and
      its `refresh!` alias, `revoke`, `to_hash`, the verb methods and the
      `:header`, `:query` and `:body` modes.
- [ ] `client.auth_code.authorize_url` refuses a `client_secret` param
      (`auth_code.rb`, `assert_valid_params`).
- [ ] `get_token` works for a JSON and a form-encoded token response.
- [ ] The matching examples of the gem's suite pass.
