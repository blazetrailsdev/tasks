---
title: "Readiness knows the route helper a mounted app names"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11913 (finding 21). `RouteVisitor#visit_call_node` in `packages/app-parity/lib/extract-rails-calls.rb` has no `:mount` arm, so `trails-parity --readiness` counts the helper of a mounted app as an unknown method.

- `mount Sidekiq::Web => "/sidekiq"` names `sidekiq_web_path`, and `mount Blazer::Engine, at: "/blazer", as: :stats` names `stats_path`. Today neither is known.
- Rails: `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb:605` (`mount`): `as = app_name(app, rails_app) if as == DEFAULT`, then `match(path_or_action, to: app, as:, ...)`, so the name goes through `name_for_action` in the current scope.
- `app_name` in the same file: a Railtie is named by `app.railtie_name`; any other class by `ActiveSupport::Inflector.underscore(app.name).tr("/", "_")`; an object that is not a class has no name.

The converged shape is a `:mount` arm that finds `as` as `app_name` does and calls the visitor's existing `route`, which already applies the scope. A constant's `railtie_name` can be set in the gem (`engine_name`), which the extractor does not read, so an engine without `as:` needs a rule that does not record a wrong name.

## Acceptance criteria

- `mount App => "/path"` and `mount App, at: "/path"` make the helper Rails names known, with and without `as:`, and inside `namespace`, `scope` and `resources`.
- An app whose name cannot be read from the routes file records no helper rather than a wrong one.
- The names are compared with those the installed actionpack generates for the same routes file.
- `packages/app-parity/test/cli.test.ts` covers each case.
