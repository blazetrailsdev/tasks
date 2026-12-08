---
title: "Port the view_component component, tse and test-unit generators"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-tooling
packages: ["view-component", "trailties"]
deps: ["view-component-engine"]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

This story ports:

- `vendor/view_component/v4.25.0/lib/generators/view_component/abstract_generator.rb:1-76`;
- `component/component_generator.rb:1-82`, with its options `--call`,
  `--inline`, `--locale`, `--parent`, `--preview`, `--sidecar`, `--stimulus`
  and `--typescript` (`:14-21`), and its `component.rb.tt`;
- `erb/`, which is `tse` per docs/ruby-ts-conventions.md;
- `test_unit/`, which emits a Vitest file.

`trails g component UserCard user` resolves this generator through trailties'
lookup. The test files are `vendor/view_component/v4.25.0/test/sandbox/test/generators/component_generator_test.rb` (37),
`erb_generator_test.rb` (8) and `test_unit_generator_test.rb` (1).

## Acceptance criteria

- `trails g component UserCard user` writes
  `app/components/user-card-component.ts` and `user-card-component.html.tse`,
  and the app builds.
- The three test files are ported.
