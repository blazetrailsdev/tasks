---
title: "omniauth: port lib/omniauth.rb, Form, FailureEndpoint and AuthenticityTokenProtection"
status: in-progress
updated: 2026-12-18
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-package-setup"]
deps-rfc: []
est-loc: 620
priority: null
pr: trails#11544
claim: "2026-12-18T02:53:59Z"
assignee: "omniauth-package-setup"
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/lib/omniauth.rb` (209), `form.rb` (111), `failure_endpoint.rb` (55),
`authenticity_token_protection.rb` (34); `spec/omniauth/utils_spec.rb`
(11 of its 12 examples; `merges hash subclasses`, `:26-30`, builds `KeyStore`s and
lands with `omniauth-auth-hash`). RFC § 6 on `Form::DEFAULT_CSS` as a string constant. The two
`SignIns` constants read at `omniauth.rb:51-52` land with
`omniauth-strategy-modules` (RFC Rollout notes). The `mock_auth` default builds an
`AuthHash` (`omniauth.rb:48`), so that setting, `add_mock` and `mock_auth_for` land
with `omniauth-auth-hash`, and this story does not wait for `hashie-mash`.

## Acceptance criteria

- [ ] The four files ported; `OmniAuth.config` answers
      `packages/devise/lib/trails/routes.ts:379` and `:450`.
- [ ] `utils_spec.rb`'s examples pass, less `merges hash subclasses` (11).
