---
title: "rails-8-1-render-tracker-and-finder-order-columns"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11524
claim: "2026-12-17T01:51:07Z"
assignee: "activemodel-normalization-and-dirty-are-concerns"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1's `load_defaults "8.1"` sets two keys whose readers trails has not ported. PR trails#11501 (story `rails-8-1-4-1-trailties-application`) seats both defaults in `packages/trailties/lib/application/configuration.ts`, but nothing reads them yet:

- `config.action_view.render_tracker = :ruby`. `vendor/rails/v8.1.4.1/actionview/lib/action_view/railtie.rb:105-107` has the `action_view.set_render_tracker` initializer, which assigns `ActionView.render_tracker`. `vendor/rails/v8.1.4.1/actionview/lib/action_view/dependency_tracker.rb` reads that setting to choose `RubyTracker` or `ERBTracker`. trails has no `ActionView.renderTracker`. The after_initialize forwarder in `packages/trailties/lib/trailties/action-view.ts` skips the key, as `railtie.rb:83` does.
- `config.active_record.raise_on_missing_required_finder_order_columns = true`. `vendor/rails/v8.1.4.1/activerecord/lib/active_record/core.rb` has the `mattr_accessor`, and `relation/finder_methods.rb` has the raise arm in `ordered_relation`. trails' AR has no `raiseOnMissingRequiredFinderOrderColumns`, so `active_record.set_configs` drops it.

## Acceptance criteria

- `ActionView.renderTracker` is ported, and the `action_view.set_render_tracker` initializer assigns it.
- `DependencyTracker` picks its tracker from `renderTracker`, as Rails 8.1 does.
- `ActiveRecord.raiseOnMissingRequiredFinderOrderColumns` is ported with its `finder_methods.rb` raise arm.
- The Rails tests for both are ported.
