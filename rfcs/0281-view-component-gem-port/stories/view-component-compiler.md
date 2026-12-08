---
title: "Port ViewComponent::Compiler and Base's class-side compile hooks"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-core
packages: ["view-component"]
deps: ["view-component-template"]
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

RFC Design §2 items 3–4. **Blocked on RFC Open question 1.**
`vendor/view_component/v4.25.0/lib/view_component/compiler.rb:20-63` (`compile`), `:69-94` (`find_templates_for`,
`template_formats`), `:100-160` (`reset_templates`,
`define_render_template_for`) and `:164-280` (`template_errors`,
`gather_templates`). Base's class side, `vendor/view_component/v4.25.0/lib/view_component/base.rb:612-855`: `sidecar_files`,
`__vc_compile`, `inherited`, and the collection-parameter validation (option
names come from the component map). `render_template_for` is one ported method
that dispatches over the compiler's templates, receipted
`@missingRailsCall module_eval — PERMANENT`. `compile` and `__vcCompile` are
async, and the `Mutex` is a ruby-compat `Monitor`. `inherited`
(`base.rb:699-741`) becomes own-property memo guards (CLAUDE.md,
"`inherited` is deferred").

## Acceptance criteria

- A component with `user-card-component.html.tse` and its `+phone` and `.json`
  variants renders after `build-views`, picking the template
  `find_templates_for` picks.
- `renderParent` renders the parent's template.
- `TemplateError` lists the same errors `template_errors` does.
