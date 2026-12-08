---
title: "Port the locale, preview, stimulus and tailwindcss generators"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-tooling
packages: ["view-component", "trailties"]
deps: ["view-component-component-generator"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/generators/view_component/{locale,preview,stimulus,tailwindcss}/`, with
`vendor/view_component/v4.25.0/test/sandbox/test/generators/locale_generator_test.rb` (10),
`preview_generator_test.rb` (8), `stimulus_generator_test.rb` (7) and
`tailwindcss_generator_test.rb` (5). The `haml`, `slim` and `rspec` generators
and their tests are out of scope (RFC §5).

## Acceptance criteria

- Each generator writes its Rails file set, with kebab-case names.
- The four test files are ported, and the haml, slim and rspec generators and
  their tests have `PERMANENT` unported rows.
