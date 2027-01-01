---
title: "A sign-in POST that is the first request after boot finds no Warden strategies"
status: draft
updated: 2027-01-01
rfc: "0309-devise"
cluster: null
packages: ["devise", "warden"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

In an app with lazily loaded routes, a password sign-in `POST` that is the first request after
boot is refused, because Warden has no default strategies for the scope yet. Found while porting
devise-webauthn (trails#12138) in an app made by `trails new`. It also happens with devise alone. The
generated-app test there loads the sign-in page first to avoid it
(`packages/devise-webauthn/test/generators/generated-app.trails.test.ts`).

The order, in trails and in Ruby:

- `Warden::Manager#call` builds the proxy before it calls the app
  (`vendor/warden/v1.2.9/lib/warden/manager.rb:33`, `packages/warden/lib/manager.ts`).
- The proxy copies the config (`vendor/warden/v1.2.9/lib/warden/proxy.rb:30`,
  `packages/warden/lib/proxy.ts:62`), and `Config#initialize_copy` deep-copies
  `default_strategies`, so a later change to the manager's config does not reach the proxy.
- `Devise.configure_warden!` fills `default_strategies` only when the routes are finalized
  (`vendor/devise/v5.0.4/lib/devise/rails/routes.rb:19`, `vendor/devise/v5.0.4/lib/devise.rb:486`,
  `packages/devise/lib/trails/routes.ts:97`).

This was read in the Ruby, not run. Nobody has checked that a Rails app refuses the same request.

## Acceptance criteria

- [ ] A Rails 8.1 app with devise 5.0.4 and lazy routes is sent a valid sign-in `POST` as its first
      request, and the result is recorded in the PR.
- [ ] If Rails signs the user in, trails converges on whatever draws the routes first there, with a test that
      fails before the change, and the generated-app test drops its first `GET`.
- [ ] If Rails refuses it too, the story closes as `FALSIFIED:` with that result.
