---
title: "Port ViewComponent::Collection and with_collection"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: ["view-component"]
deps: [view-component-compiler]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/collection.rb:1-85`: `render_in` (`:18-23`),
`each`, `components` (`:41-60`, building one component per item with
the collection parameter and its `_counter` / `_iteration` arguments),
spacer rendering (`:78-85`). Base's `with_collection` /
`with_collection_parameter` (`base.rb:689-692`, `:785-797`) and the
counter checks (`:840-855`) read constructor option names from the build
step's component map (RFC Design §4).

Tests: `test/sandbox/test/collection_test.rb` (18 tests).

## Acceptance criteria

- `render(UserCardComponent.withCollection(users))` renders one card per
  user, with `spacerComponent`, counter and iteration arguments.
- `collection_test.rb` ported.
