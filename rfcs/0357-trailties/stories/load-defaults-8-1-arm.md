---
title: "load-defaults-8-1-arm"
status: blocked
updated: 2026-12-14
rfc: "0357-trailties"
cluster: null
packages: ["trailties"]
deps:
  - write-the-retrospective-and-scope-the-rails-8-1-upgrade
  - rails-8-1-4-1-trailties-application
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: "2026-11-20T02:33:41Z"
assignee: "load-defaults-8-1-arm"
blocked-by: 'waits on rails-8-1-4-1-trailties-application: Rails 8.1.4.1 is vendored and that story ports load_defaults'' 8.1 arm. What is left here is calling loadDefaults("8.1") in examples/twelve-dollar-server'
closed-reason: null
---

## Context

`Configuration#loadDefaults` (`packages/trailties/src/application/configuration.ts`, the `case "8.0"` arm near line 404) ports `vendor/rails/v8.0.2/railties/lib/rails/application/configuration.rb`, whose `load_defaults` ends at `when "8.0"` (`:337`). Rails 8.1 adds a `when "8.1"` arm, but no Rails 8.1 source is vendored, so trails has nothing to port it from.

Surfaced by `examples/twelve-dollar-server` (trails#9425), a port of the challenge submission `ruby-rails-gambitboy`. That app calls `config.load_defaults 8.1` (`config/application.rb:12`), so the example has to call `loadDefaults("8.0")`.

## Acceptance criteria

- vendor/rails carries a Rails 8.1 source (bumped by the procedure in vendor/README.md § "Upgrading a source"), or an 8.1 tree vendored next to v8.0.2.
- `loadDefaults("8.1")` is ported from that tree's `when "8.1"` arm, line for line, and calls `loadDefaults("8.0")` first, as Rails does.
- `examples/twelve-dollar-server/config/application.ts` calls `loadDefaults("8.1")`, matching gambitboy.
