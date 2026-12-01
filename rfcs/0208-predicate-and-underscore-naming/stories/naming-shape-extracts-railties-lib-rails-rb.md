---
title: "naming-shape-extracts-railties-lib-rails-rb"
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

`extract-ruby-api.rb` reads railties from `lib/rails/`, so `vendor/rails/v8.0.5.2/railties/lib/rails.rb` (`module Rails`, `extend ActiveSupport::Autoload` at `:27`) is never extracted. The `Rails` entity's `file` reads `deprecator.rb`, and `extends` is empty. `trailties/lib/trails.ts` therefore pairs with nothing. `Trails._eagerloadedConstants`, ActiveSupport::Autoload's `@_eagerloaded_constants` (`activesupport/lib/active_support/dependencies/autoload.rb:37`), labels `invented` and carries `@noRailsEquivalent CONVERGEABLE naming-shape-extracts-railties-lib-rails-rb`.

## Acceptance criteria

- [ ] The Ruby extractor reads `railties/lib/rails.rb`, and `rails-api.json` records `Rails`'s `extend ActiveSupport::Autoload`.
- [ ] `trails.ts` pairs with `rails.rb`. The receipt on `_eagerloadedConstants` is removed, and the row labels `ivar`.
