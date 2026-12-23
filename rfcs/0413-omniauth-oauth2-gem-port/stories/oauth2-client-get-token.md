---
title: "Port OAuth2::Client#get_token and #revoke_token"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-client
packages: ["oauth2"]
deps: ["oauth2-access-token"]
deps-rfc: []
est-loc: 850
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

Split out of RFC 0413 by `oauth2-vendor-sources`, which measured the test suites. `vendor/oauth2/v2.1.0/lib/oauth2/client.rb:213-270` and the `parse_response` family at `:554-631`,
with `vendor/oauth2/v2.1.0/spec/oauth2/client_spec.rb:1007-1816`, about 660 code lines.

## Acceptance criteria

- [ ] `get_token` works for a JSON and a form-encoded token response, for `access_token_class`, and for the legacy `extract_access_token`.
- [ ] `revoke_token` is ported.
- [ ] The matching examples of `client_spec.rb` pass.
