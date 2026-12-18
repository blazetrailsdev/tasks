---
title: "RequestForgeryProtection's included hook delegates settings to config, not configAccessor"
status: in-progress
updated: 2026-12-18
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11552
claim: "2026-12-18T16:52:36Z"
assignee: "request-forgery-protection-included-delegates-to-config"
blocked-by: null
closed-reason: null
---

## Context

`ActionController::RequestForgeryProtection`'s `included` block
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/request_forgery_protection.rb:73-108`)
seats each setting with `singleton_class.delegate :x, :x=, to: :config` and
`delegate :x, :x=, to: :config`, the Rails 8.1 replacement for
`ActiveSupport::Configurable#config_accessor`. The trails hook
(`packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts:228-292`)
still calls `base.configAccessor(...)`, the pre-8.1 shape, so a host must
answer `configAccessor`. `OmniAuth::RailsCsrfProtection::TokenVerifier`
(`packages/omniauth-rails-csrf-protection/lib/token-verifier.ts`), which in
Rails defines only `config` before including the module
(`vendor/omniauth-rails_csrf_protection/v2.0.1/lib/omniauth/rails_csrf_protection/token_verifier.rb:25-34`),
carries a `configAccessor` seat for that reason.

## Acceptance criteria

- [ ] The `included` hook seats the seven settings by `delegate` to `config` on
      the singleton and on instances, as Rails 8.1 does, and no longer calls
      `configAccessor`.
- [ ] `RequestForgeryProtectionHost` drops `configAccessor`.
- [ ] `TokenVerifier`'s `configAccessor` seat and its `CONVERGEABLE` receipt
      are deleted.
