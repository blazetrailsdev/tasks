---
title: "Readiness honours enum's scopes and instance_methods options, and an empty route prefix"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

Left over from trails#11913. The Ruby extractor of `@blazetrails/app-parity` (`packages/app-parity/lib/extract-rails-calls.rb`) departs from Rails in two places, so `trails-parity --readiness` reads a name Rails never defines as known.

- `CallVisitor#declare_enum` records `<label>`, `not_<label>`, `<label>?` and `<label>!` for every label. Rails defines the scopes only `if scopes` and the instance methods only `if instance_methods`: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/enum.rb:303-322` (`define_enum_methods`). `enum :s, %w[x y], scopes: false, instance_methods: false` records all eight names. The options are already named in `ENUM_OPTIONS`, only to be left out of the labels.
- `RouteVisitor#join` drops empty parts. `merge_shallow_prefix_scope` and `merge_as_scope` join on `parent ?`, so an empty string stays a part: `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb:1203-1209`. `scope(as: :v1, shallow_prefix: "") { resources(:rs, shallow: true) { resources :ts } }` names `_r_ts_path`; the visitor names `r_ts_path`.

The converged shape: `declare_enum` guards each pair with its option as `define_enum_methods` does, where a literal `false` is the only value that turns it off, and the two scope merges join as Rails does, apart from the `join` that `name_for_action` mirrors with `select(&:present?)`.

## Acceptance criteria

- `scopes: false` records no scope and `instance_methods: false` no `?` or `!` method; the attribute, the plural class method and the other pair stay.
- An empty `shallow_prefix:` or `as:` gives the helper names actionpack generates for the same routes file.
- `packages/app-parity/test/cli.test.ts` covers each, and fails without the change.
