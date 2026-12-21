---
title: "Port the scaffold tests that run inside a generated engine"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: test-ports
packages: [trailties]
deps:
  - trailties-test-move-misplaced-tests
  - trailties-plugin-generator-part-2-and-plugin-command
  - port-trailties-plugin-command
  - port-plugin-helpers-with-new-plugin
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11664
claim: "2026-12-21T12:20:53Z"
assignee: "full-plugin-generated-classes-resolve-host-parent"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.0.2/railties/test/generators/scaffold_generator_test.rb:571-688` holds seven tests that shell out through `with_new_plugin` and `bin/rails`. They are `it.skip` in `packages/trailties/test/generators/trails/scaffold/scaffold-generator.test.ts` (moving to `test/generators/scaffold-generator.test.ts` in `trailties-test-move-misplaced-tests`).

Sizing comes from the pilot `trailties-port-generator-tests-onto-generators-test-case`: about 9 LOC per Rails test on `controller_generator_test.rb`, about 33 on `scaffold_generator_test.rb`.

## Acceptance criteria

- The seven tests run against a generated engine.
