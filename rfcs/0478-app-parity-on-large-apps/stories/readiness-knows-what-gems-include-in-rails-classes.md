---
title: "readiness-knows-what-gems-include-in-rails-classes"
status: in-progress
updated: 2027-01-02
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12194
claim: "2027-01-02T00:11:36Z"
assignee: "readiness-knows-what-gems-include-in-rails-classes"
blocked-by: null
closed-reason: null
---

## Context

`gemEntities` of `packages/app-parity/lib/rails-manifest.json` holds the classes and modules of each
ported gem (`packages/parity/lib/api-compare/readiness-manifest.ts`, `gemEntities`). It does not hold
what a gem mixes into a Rails class in an `ActiveSupport.on_load` block, so `--readiness` lists these
calls as `undefined`:

- `sign_in`, `warden` and `authenticate_user!` in a controller:
  vendor/devise/v5.0.4/lib/devise.rb:468 includes `Devise::Controllers::Helpers`, and
  vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb:136 defines a helper per mapping.
- `devise` in a model: vendor/devise/v5.0.4/lib/devise/orm/active_record.rb:5 extends `Devise::Models`.
- `broadcasts_to` in a model: vendor/turbo-rails/v2.0.23/lib/turbo/engine.rb:69.
- `kredis_list` in a model: vendor/kredis/v1.8.0/lib/kredis/railtie.rb:31.

## Acceptance criteria

- `gemEntities` gives the Rails class of an `on_load` hook the modules the gem includes or extends there,
  read from the gem's source or from a table that cites each hook's file and line.
- `sign_in` in a controller and `devise` in a model are calls to `devise` when the app's `Gemfile.lock` has it, each with a test.
- The helpers Devise defines for a `devise_for` scope of the routes (`current_user`, `authenticate_user!`,
  `user_signed_in?`) are calls to `devise`.
- `plan gems` counts none of them as a site of another gem.
