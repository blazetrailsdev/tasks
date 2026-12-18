---
title: "Set the example apps' filterParameters in config/application.ts so they reach filterAttributes"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11542
claim: "2026-12-18T00:29:02Z"
assignee: "default-transformer-missing-gem-warning-per-app"
blocked-by: null
closed-reason: null
---

## Context

`active_record.set_filter_attributes` registers a plain `onLoad` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/railtie.rb:328-332`). trails' load hooks have run before `config/initializers` (packages/trailties/CLAUDE.md, "A framework's load hooks have run by the end of boot (`ActiveSupport.on_load`)"). So a `filterParameters` list set in an initializer reaches the request log filter but not `ActiveRecord::Base.filterAttributes`, and inspecting a record prints the columns it names. The operator ruled on 2026-12-17 that the app generator writes the list into `config/application.ts` (trails#11533).

Two example apps still set it in an initializer:

- `examples/chat/config/initializers/filter-parameter-logging.ts:3` (`filterParameters.push(...)`)
- `examples/chatter/config/initializers/filter-parameter-logging.ts:8` (`filterParameters.concat([...])`)

## Acceptance criteria

- [ ] Both apps set the list in `config/application.ts`, as `packages/trailties/lib/generators/trails/app/templates/config/application.ts.tt` does, and keep the initializer as the generated comment-only file.
- [ ] In each app, `Base.filterAttributes` contains `passw` and `token` after boot (a test, or a `trails runner` check recorded in the PR).
