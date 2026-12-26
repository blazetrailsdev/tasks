---
title: "Port the scroll-prop, RawJson and big-integer spec files"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-testing
packages: ["inertia"]
deps:
  ["inertia-props-resolver", "inertia-renderer", "inertia-test-helpers", "inertia-test-dummy-app"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC §7: `scroll_prop_spec.rb`, `scroll_metadata_spec.rb`, `raw_json_spec.rb`, `big_integers_spec.rb`, `preserve_big_integers_spec.rb` (61 examples). Kaminari and Pagy are stubbed as in the gem, or use the §8 fixtures; nothing is parked. `preserve_big_integers_spec` asserts through the test helpers. Ports the `spec/dummy` controllers and routes these examples hit into `packages/inertia/test/dummy` (RFC §1).

## Acceptance criteria

- All five files pass.
