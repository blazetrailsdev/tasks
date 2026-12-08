---
title: "Port ViewComponent::Config, Configurable and the error classes"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["view-component"]
deps: [view-component-vendor-and-package]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §3. `vendor/view_component/v4.25.0/lib/view_component/config.rb:1-301` holds
`Config::Options` (an `ActiveSupport::OrderedOptions` subclass with renamed
and removed keys, `:9-80`), `Config.defaults` (`:106-230`) and the
`current` class attribute (`:289`). `configurable.rb:1-33` wires
`config.view_component` onto a Rails app. `errors.rb:1-286` defines 30
error classes, each with a fixed `MESSAGE` (`BaseError`, `:2-6`), which
every later story raises.

Option keys are camelCase (CLAUDE.md, "Casing is translated"):
`view_component_path` is `viewComponentPath`. `default_preview_paths` and
the engine-preview arms (`:232-255`) read `Rails::Engine.subclasses`;
port them against trailties' `Engine`.

Tests: `test/sandbox/test/config_test.rb` (25 tests).

## Acceptance criteria

- Every class in `errors.rb` exists at its Ruby name with its Ruby message.
- `Config.defaults` answers every Ruby default, and the renamed / removed
  key arms raise or warn as Rails does.
- `config_test.rb` ported; `parity:api:calls` clean for the three files.
