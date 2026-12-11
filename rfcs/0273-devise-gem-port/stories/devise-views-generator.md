---
title: "devise-views-generator"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11361
claim: "2026-12-11T18:25:25Z"
assignee: "devise-views-generator"
blocked-by: null
closed-reason: null
---

## Context

Split from `devise-generators` (LOC ceiling). Ports
`vendor/devise/v5.0.4/lib/generators/devise/views_generator.rb:1-145`
(`ViewPathTemplates`, `SharedViewsGenerator`, `FormForGenerator`,
`SimpleFormForGenerator`, `ErbGenerator` (trails: tse), `MarkerbGenerator`,
`ViewsGenerator`) to `packages/devise/lib/generators/devise/views-generator.ts`.
Source views are `packages/devise/app/views/devise/**` (`.html.tse`); the
`simple_form_for` and `markerb` templates
(`lib/generators/templates/{simple_form_for,markerb}/**`) need trails
counterparts under `packages/devise/lib/generators/templates/`. Model on the
install generator in `packages/devise/lib/generators/devise/`; tests run in the
`trailties` vitest project (`packages/devise/test/generators/**`).

## Acceptance criteria

- All seven classes ported; `hook_for :form_builder` / `:markerb` / `:erb`
  (`:tse`) and `invoke SharedViewsGenerator` wired as Rails does.
- `vendor/devise/v5.0.4/test/generators/views_generator_test.rb` ported to
  `packages/devise/test/generators/views-generator.test.ts`, names verbatim.
