---
title: "Which gem to port next: rank an app's unported gems by usage and dependency order"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: gem-porting
packages: [app-parity]
deps: [app-migration-gems-level, app-migration-rails-api-readiness]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11936
claim: "2026-12-27T13:19:55Z"
assignee: "app-migration-gem-port-order"
blocked-by: null
closed-reason: null
---

## Context

`app-migration-gems-level` lists an app's `no port` and `partial` gems but not
which to start with. The Gemfile.lock `GEM` specs already carry each gem's
dependencies, and the readiness scan (`app-migration-rails-api-readiness`)
already resolves app call sites to constants.

## Acceptance criteria

- [ ] For each `no port` / `partial` direct gem, the report shows: app call
      sites that reference the gem's constants (per level), the gem's own
      unported dependencies from Gemfile.lock, and its Ruby size (files,
      `def`s) read from the installed gem or the fetched source.
- [ ] Gems are ordered so a gem's unported dependencies come before it, then by
      app call-site count; dependency cycles are reported as groups.
- [ ] A gem the app never references from `app/`, `config/` or `lib/` is marked
      "possibly unused" instead of ranked.
- [ ] Verified on Campfire (`vendor/campfire/v1.5.13/Gemfile.lock`) and
      trailmap (`rails/Gemfile.lock`).
