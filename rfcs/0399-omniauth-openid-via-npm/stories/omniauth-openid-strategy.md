---
title: "Port OmniAuth::Strategies::OpenID and its spec; unblock devise"
status: in-progress
updated: 2026-12-21
rfc: "0399-omniauth-openid-via-npm"
cluster: oid-strategy
packages: ["omniauth-openid"]
deps:
  - rack-openid-middleware
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11685
claim: "2026-12-21T19:50:53Z"
assignee: "omniauth-openid-strategy"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5–6. `vendor/omniauth-openid/v2.0.2/lib/omniauth/strategies/open_id.rb`
and `spec/omniauth/strategies/open_id_spec.rb`.

## Acceptance criteria

- [ ] The strategy and the `openid`/`open_id` camelizations are ported.
      `parity:api` is 100% for omniauth-openid.
- [ ] The 3 live spec examples pass. The 4 pending or bodiless examples are
      ported as pending.
- [ ] Package README.
- [ ] `Devise::OmniAuth::Config#strategy_class` resolves `:openid`. Update
      `devise-test-app-initializer-omniauth-providers` so it no longer waits
      on OpenID.
