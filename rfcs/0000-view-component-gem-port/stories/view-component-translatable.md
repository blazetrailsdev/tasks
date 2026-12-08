---
title: "Port ViewComponent::Translatable (sidecar locale files and t)"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: ["view-component", "i18n"]
deps: [view-component-compiler]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/translatable.rb:1-178`: sidecar `*.yml` discovery
and the per-component `I18nBackend < I18n::Backend::Simple`
(`:54-72`, `:104-127`), class and instance `translate` (`:82-102`,
`:129-151`), HTML-safe translation (`:159-178`). Translation loading is
an awaited step at boot (CLAUDE.md, "A translation lookup is synchronous;
the load is an awaited step"); the backend is built in `__vcCompile`
(`compiler.rb:58`), which is already awaited.

Tests: `test/sandbox/test/translatable_test.rb` (29 tests).

## Acceptance criteria

- A component's `user-card-component.en.yml` is read and `this.t(".title")`
  resolves against it, falling back to the app's I18n.
- `translatable_test.rb` ported.
