---
title: "Port inertia prop types and prop mixins (incl. PropLiveable)"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-core
packages: ["inertia"]
deps: ["inertia-vendor-and-package"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/`: `base_prop.rb`, `always_prop.rb`, `optional_prop.rb`, `lazy_prop.rb`, `defer_prop.rb`, `merge_prop.rb`, `once_prop.rb`, `cached_prop.rb`, `scroll_prop.rb`, `ignore_on_first_load_prop.rb`, `prop_mergeable.rb`, `prop_onceable.rb`, `prop_cacheable.rb`, `prop_liveable.rb` (prepended by seven prop types), `prop_evaluator.rb`, `scroll_metadata.rb` (Kaminari, Pagy and Hash adapters, which detect their library by constant lookup, §8), `raw_json.rb`, `big_integers.rb`. `PropEvaluator`'s `instance_exec` accepts arrow closures and `function` callbacks called with the controller as `this`. Specs are owned by `inertia-prop-types-test` and `inertia-scroll-and-json-test`.

## Acceptance criteria

- `InertiaRails.defer`, `.optional`, `.always`, `.merge`, `.deepMerge`, `.once`, `.cached`, `.scroll` exist, with Rails' option names camelCased.
- `pnpm parity:api` shows no missing methods for these files.
