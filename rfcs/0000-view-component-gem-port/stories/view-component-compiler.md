---
title: "Port ViewComponent::Compiler, Template and CompileCache onto precompiled template modules"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["view-component", "actionview"]
deps: [view-component-base-rendering]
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

RFC Design §2, items 2–4; **blocked on the operator ruling in RFC Open
question 1**. `vendor/view_component/v4.25.0/lib/view_component/compiler.rb:20-63` (`compile`),
`:69-94` (`find_templates_for`, `template_formats`),
`:100-160` (`reset_templates`, `define_render_template_for`),
`:164-280` (`template_errors`, `gather_templates`);
`template.rb:18-242` (`Template::File` / `Inline` / `InlineCall` /
`Inherited`, `compile_to_component` at `:156-168`,
`call_method_name` / `safe_method_name` at `:196-204`);
`compile_cache.rb:13-98`; Base's class side `base.rb:612-855`
(`sidecar_files`, `__vc_compile`, `inherited`, collection-parameter
validation).

`compile_to_component`'s `class_eval` becomes loading the build step's
emitted module through actionview's `rbFLoad`-shaped `import()` and
seating its export at `callMethodName` / `safeMethodName`.
`render_template_for` is one ported method that dispatches over the
compiler's templates. `compile` and `__vcCompile` are async; the
`Mutex` is a ruby-compat `Monitor`. `inherited` (`base.rb:699-741`) is
own-property memo guards (CLAUDE.md, "`inherited` is deferred").

## Acceptance criteria

- A component with `user-card-component.html.tse` (and `+phone` / `.json`
  variants) renders after `build-views` has emitted its modules, picking
  the template `find_templates_for` picks.
- `render_parent` renders the parent's template.
- Every `module_eval` / `class_eval` site carries
  `@missingRailsCall … — PERMANENT` citing the actionview precompile section.
- `template_regression_test.rb` and `template_annotation_test.rb` ported.
