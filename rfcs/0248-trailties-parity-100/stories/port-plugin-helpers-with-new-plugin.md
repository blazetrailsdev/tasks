---
title: "port-plugin-helpers-with-new-plugin"
status: done
updated: 2026-12-20
rfc: "0248-trailties-parity-100"
cluster: test-ports
packages: [trailties]
deps:
  - trailties-test-move-misplaced-tests
  - trailties-plugin-generator-part-2-and-plugin-command
  - port-trailties-plugin-command
  - generated-plugin-bin-trails-cannot-boot
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11220
claim: "2026-12-20T19:50:48Z"
assignee: "port-plugin-helpers-with-new-plugin"
blocked-by: null
closed-reason: null
---

## Context

`test_controller_tests_pass_by_default_inside_mountable_engine` and `..._inside_full_engine` (`vendor/rails/v8.0.2/railties/test/generators/scaffold_controller_generator_test.rb`) call `with_new_plugin` from `vendor/rails/v8.0.2/railties/test/generators/plugin_helpers.rb`, which has no trails counterpart. Both are empty `it.skip`s in `packages/trailties/test/generators/trails/scaffold-controller/scaffold-controller-generator.test.ts` (moving to `test/generators/scaffold-controller-generator.test.ts` in `trailties-test-move-misplaced-tests`).

## Acceptance criteria

- `with_new_plugin` is ported beside `generators-test-helper.ts`.
- Both tests run un-skipped with their Rails bodies.
