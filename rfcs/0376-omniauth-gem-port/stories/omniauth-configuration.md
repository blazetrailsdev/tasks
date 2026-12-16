---
title: "omniauth: port lib/omniauth.rb, Form, FailureEndpoint and AuthenticityTokenProtection"
status: draft
updated: 2026-12-16
rfc: "0376-omniauth-gem-port"
cluster: oa-core
packages: ["omniauth"]
deps: ["omniauth-auth-hash"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/lib/omniauth.rb` (209), `form.rb` (111), `failure_endpoint.rb` (55),
`authenticity_token_protection.rb` (34); `spec/omniauth/utils_spec.rb`
(12 examples). RFC § 6 on `Form::DEFAULT_CSS` as a string constant. The two
`SignIns` constants read at `omniauth.rb:51-52` land with
`omniauth-strategy-modules` (RFC Rollout notes).

## Acceptance criteria

- [ ] The four files ported; `OmniAuth.config` answers
      `packages/devise/lib/trails/routes.ts:379` and `:450`.
- [ ] `utils_spec.rb`'s 12 examples pass.
