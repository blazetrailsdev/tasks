---
title: "Spreading Parameters passes its permitted keys or is reported"
status: draft
updated: 2026-12-28
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Spreading `ActionController::Parameters` type-checks and does the wrong thing. `new Post({ ...this.params.expect({ post: ["title"] }), author })` copies the instance's own fields instead of its keys (`_permitted`, declared at `packages/actionpack/lib/action-controller/metal/strong-parameters.ts:192`), and Active Record raises `UnknownAttributeError: unknown attribute '_permitted' for Post`. Seen while running `examples/homepage` for trails#11983. The example's `CommentsController#create` had been written this way and passed `tsc`. The way that works is `.merge({ author })`. `base-new-scoped-merge-spreads-parameters` (closed) was the same mistake inside trails.

Rails: a permitted `Parameters` converts with `to_hash` (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/strong_parameters.rb:350`), so `Post.new(**post_params, author: user)` passes its keys, and an unpermitted one raises `UnfilteredParameters`.

## Acceptance criteria

- The converged shape, as far as the language allows: spreading a permitted `Parameters` yields its permitted keys, and spreading an unpermitted one raises `UnfilteredParameters`. If JS cannot do that, the spread is reported when the app is type-checked or linted.
- No private field of `Parameters` reaches a model through a spread.
- A test covers a permitted and an unpermitted spread, and fails before the fix.
