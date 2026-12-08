---
title: "Port ViewComponent::Translatable (sidecar locale files and t)"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-features
packages: ["view-component", "i18n"]
deps: ["view-component-compiler", "view-component-test-helpers"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/translatable.rb:1-178`:

- sidecar `*.yml` discovery and the per-component
  `I18nBackend < I18n::Backend::Simple` (`:54-72`, `:104-127`);
- class and instance `translate` (`:82-102`, `:129-151`);
- HTML-safe translation (`:159-178`).

The backend is built in the awaited `__vcCompile` (`compiler.rb:58`), per
CLAUDE.md, "A translation lookup is synchronous; the load is an awaited step".
Test files:

- `vendor/view_component/v4.25.0/test/sandbox/test/translatable_test.rb` (29 tests)
- `components/deeply_nested_translation_test.rb` (3)
- `components/relative_translation_partial_component_test.rb` (1)

## Acceptance criteria

- A component's `user-card-component.en.yml` is read, and `this.t(".title")`
  resolves against it, falling back to the app's I18n.
- The three test files are ported.
