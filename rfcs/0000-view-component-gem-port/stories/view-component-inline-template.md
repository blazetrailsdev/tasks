---
title: "Port ViewComponent::InlineTemplate as a static per-handler template field"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: ["view-component", "trails-tsc"]
deps: [view-component-compiler]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/inline_template.rb:1-55`: a class-level
`method_missing` that answers any `*_template` call (`:10-39`) and stores
`Template.new(source, language, path, lineno)`. RFC Design §4: a static
`tseTemplate` field per registered handler, read by the build step; no
Proxy. `Template::Inline` (`template.rb:76-108`) loads the emitted
module like a sidecar. `MultipleInlineTemplatesError` is raised by the
build step and by the class if two are declared.

Tests: `test/sandbox/test/inline_template_test.rb` (19 tests).

## Acceptance criteria

- A component whose `static tseTemplate` field is `` `<h1><%= this.title %></h1>` `` renders after `trails build`.
- `inline_template_test.rb` ported; anonymous-class cases parked
  `PERMANENT-SKIP:` per RFC §5.
