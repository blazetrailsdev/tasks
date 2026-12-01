---
title: "trailtie-subclasses-replaces-registry"
status: in-progress
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps:
  - ruby-compat-naming-shape-pairs-with-vendored-ruby
deps-rfc: []
est-loc: null
priority: null
pr: trails#10970
claim: "2026-12-01T15:59:28Z"
assignee: "naming-shape-burn-down-ar-actionview-actionpack-invented"
blocked-by: null
closed-reason: null
---

## Context

`Rails::Railtie.subclasses` is `super.reject(&:abstract_railtie?).sort` (`vendor/rails/v8.0.5.2/railties/lib/rails/railtie.rb:148-150`), over Ruby's `Class#subclasses`. `packages/trailties/lib/trailtie.ts` keeps an invented `static _registry` array instead, which `subclasses` reads and a register step pushes to. It is receipted `@noRailsEquivalent CONVERGEABLE trailtie-subclasses-replaces-registry`.

## Acceptance criteria

- [ ] `Trailtie.subclasses` reads the class tree through `DescendantsTracker` (packages/activesupport/CLAUDE.md, "`Class#subclasses` is seated on a class's first own write"), and `_registry` is deleted.
- [ ] The trailties railtie tests stay green.
