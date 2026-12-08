---
title: "Port the view_component generators (component, tse, locale, preview, stimulus, tailwindcss, test-unit)"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-tooling
packages: ["view-component", "trailties"]
deps: [view-component-engine]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/generators/view_component/`: `abstract_generator.rb:1-76`,
`component/component_generator.rb:1-82` (options `--call`, `--inline`,
`--locale`, `--parent`, `--preview`, `--sidecar`, `--stimulus`,
`--typescript`, `:14-21`) and its `component.rb.tt`; `erb/`,
`locale/`, `preview/`, `stimulus/`, `tailwindcss/`, `test_unit/`.
`trails g component UserCard user` resolves this generator through
trailties' lookup, as `rails g component` resolves the gem's. Per
docs/ruby-ts-conventions.md the `erb` generator is `tse`, the generated
component is `.ts` with a constructor options object, and `test_unit`
emits a Vitest file. `haml`, `slim` and `rspec` are out (RFC §5).

Tests: `test/sandbox/test/generators/*_test.rb` except haml / slim / rspec.

## Acceptance criteria

- `trails g component UserCard user` writes
  `app/components/user-card-component.ts` and
  `user-card-component.html.tse`, and the app builds.
- The ported generator test files pass; haml / slim / rspec have
  `PERMANENT` unported rows.
