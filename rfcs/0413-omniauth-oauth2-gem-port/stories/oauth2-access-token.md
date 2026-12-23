---
title: "Port OAuth2::AccessToken construction, expiry and to_hash"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps:
  - oauth2-client-request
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

RFC § Design 3-4. `lib/oauth2/access_token.rb` without `refresh`, `revoke`,
`request` and the verb methods, with `spec/oauth2/access_token_spec.rb:1-894`,
`:958-999` and `:1233-1277`. `Client#get_token` is `oauth2-client-get-token`; the
requests and `AuthCode` are `oauth2-token-requests-and-auth-code`.

## Acceptance criteria

- [ ] `from_hash`, `from_kvform`, the constructor, `expires?`, `expired?` and
      `to_hash` are ported, with their warnings.
- [ ] The matching examples of the gem's suite pass.
