---
title: "models plugin: only a descendant of ActiveRecord Base is a model, not any class named Base"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11010
claim: "2026-12-02T13:56:39Z"
assignee: "bun-trails-build-typecheck-sync-rpc-handle-fd"
blocked-by: null
closed-reason: null
---

## Context

Found while trying to reproduce `generated-app-build-intermittent-view-ivar-types` (trails#11004).

The models half of the typed build decides which classes are models by the
superclass's bare name. `collectBaseDescendants`
(`packages/activerecord-cli/lib/type-virtualization/transitive-extends-walker.ts:29-32`)
defaults `rootNames` to `new Set(["Base"])`, and `resolve-target.ts:17` accepts
`name === "Base"`. `appModelsPlugin`
(`packages/trails-tsc/lib/models-plugins.ts:7`, and the same detection in
`packages/activerecord-cli/lib/ts-plugin.ts`) runs over every app file.

In a generated app `ApplicationController extends ActionController.Base`,
`ApplicationJob extends ActiveJob.Base` and `ApplicationMailer extends
ActionMailer.Base` all have a root whose bare name is `Base`, so controllers,
jobs and mailers are treated as ActiveRecord models: they get virtual
attribute declarations inserted and their positions remapped. Rails has no
such ambiguity: only a descendant of `ActiveRecord::Base`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/base.rb:282`) is a model.

## Acceptance criteria

- A class is a model root only when its superclass symbol resolves to
  `@blazetrails/activerecord`'s `Base` (by declaration, not by name), in the
  walker, `resolve-target.ts` and both plugins.
- A test builds a fixture with a controller, a job and a mailer beside a
  model and asserts only the model's file is virtualized.
- `bin/trails build` on a freshly generated app still passes.
