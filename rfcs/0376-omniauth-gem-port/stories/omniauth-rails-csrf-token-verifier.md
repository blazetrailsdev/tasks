---
title: "Create @blazetrails/omniauth-rails-csrf-protection and port TokenVerifier"
status: in-progress
updated: 2026-12-18
rfc: "0376-omniauth-gem-port"
cluster: oa-app
packages: ["omniauth-rails-csrf-protection"]
deps: ["vendor-omniauth-rails-csrf-protection-source"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11552
claim: "2026-12-18T15:39:45Z"
assignee: "omniauth-rails-csrf-token-verifier"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. `token_verifier.rb` (72) and `version.rb` (5) of
`omniauth-rails_csrf_protection` v2.0.1. `TokenVerifier` uses only ActionPack, so
this does not wait for `@blazetrails/omniauth`; the Railtie and the upstream
tests, which do, are `omniauth-rails-csrf-protection-port`. trails tracks Rails
8.1, so only the `ActionPack.version >= 8.1.a` arm of `token_verifier.rb:17-28`
is ported: `config` delegates to `ActionController::Base.config`, then
`ActionController::RequestForgeryProtection` is included. The `< 8.1` arm
(`ActiveSupport::Configurable`, `undef_method` / `define_method` loop) is a
permanent row.

## Acceptance criteria

- [ ] `packages/omniauth-rails-csrf-protection` exists, published, depending on
      `@blazetrails/actionpack`; `compareApi` turned on, with `railtie.rb` left
      to `omniauth-rails-csrf-protection-port`.
- [ ] `TokenVerifier#call` is `dup._call(env)`; `_call` builds an
      `ActionDispatch::Request` from a copy of `env` and raises
      `ActionController::InvalidAuthenticityToken` unless the awaited
      `isVerifiedRequest()`
      (`packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts`)
      answers true. `call` is async.
- [ ] A `.trails.test.ts` covers a GET, a POST without a token, with a bad token
      and with a valid one. Upstream tests `TokenVerifier` only through a booted app.
- [ ] `NOTICE` and a `LICENSES.md` row record the MIT license (© 2019 Cookpad Inc.).
