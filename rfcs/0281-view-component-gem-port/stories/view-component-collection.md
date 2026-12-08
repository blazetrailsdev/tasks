---
title: "Port ViewComponent::Collection and with_collection"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-features
packages: ["view-component"]
deps: ["view-component-compiler", "view-component-test-helpers"]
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

`vendor/view_component/v4.25.0/lib/view_component/collection.rb:1-85` covers:

- `render_in` (`:18-23`) and `each`;
- `components` (`:41-60`), which builds one component per item with the
  collection parameter and its `_counter` / `_iteration` arguments;
- spacer rendering (`:78-85`).

Base's `with_collection` and `with_collection_parameter` (`base.rb:689-692`,
`:785-797`) are ported here. The test file is `vendor/view_component/v4.25.0/test/sandbox/test/collection_test.rb` (329
lines, 18 tests).

## Acceptance criteria

- `render(UserCardComponent.withCollection(users))` renders one card per
  user, with `spacerComponent`, counter and iteration arguments.
- `collection_test.rb` is ported.
