---
title: "scaffold writes include ActiveModel::Model like any other concern"
status: ready
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps:
  - model-is-an-includable-concern
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails-parity scaffold` writes a concern's dependency as `include(X, Dep)` after `extend(X, Concern)`, so `Concern.appendFeatures` queues it (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/concern.rb:129-140`). `ActiveModel::Model` is the exception: `packages/app-parity/lib/scaffold.ts` treats the includes in its `EXTERNAL` table apart, and for a concern writes `Concern.appendFeatures.call(Model as object, X as object)` (trails#11919).

In Rails there is no special case: `ActiveModel::Model` is itself an `ActiveSupport::Concern` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/model.rb`), so `include ActiveModel::Model` in a concern is an ordinary include. The trails `Model` (`packages/activemodel/lib/model.ts`) is a class with a `static [included]` hook, and that hook would run on the concern instead of on the class that includes it. `model-is-an-includable-concern` removes the hook, but does not cover the scaffold.

## Acceptance criteria

- A scaffolded concern with `include ActiveModel::Model` is written with `include(X, Model)`, as for any other dependency.
- The `Concern.appendFeatures.call(...)` branch in `packages/app-parity/lib/scaffold.ts` is deleted, and nothing in the scaffold tells `ActiveModel::Model` apart when it writes an include.
- The scaffold test for a concern that includes `ActiveModel::Model` still loads the generated file and shows that the concern's own methods win over those of `Model`.
