---
title: "namespaced-controller-layout-in-static-block-loses-its-view-path"
status: draft
updated: 2027-01-02
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A namespaced controller that calls `this.layout(...)` in its `static` block loses its views: its action
answers 406, `MissingExactTemplate`, although the template exists.

`layout` runs `_writeLayoutMethod`, which reads `_impliedLayoutName()`
(`packages/actionview/lib/layouts.ts:91`, `:144`), which reads `controllerPath()`. That memoizes its result
(`packages/actionpack/lib/abstract-controller/base.ts:158-167`). A `static` block runs while the module loads,
before the loader has given the class its namespace, so the memo for `Everythings::IdentitiesController` appears
to be `identities`, not `everythings/identities`. Every later `_prefixes()` then looks in the wrong directory.
The cause was read in the code, not traced: the symptom went away when the `layout` call was removed.

In Ruby the class already has its full name in its body, so `controller_path`
(`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/base.rb:118`) and `_implied_layout_name`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/layouts.rb:345`) are right there.

Found in `examples/devise-gallery/app/controllers/everythings/identities-controller.ts`, which passes
`layout` to `render` instead. No other namespaced controller in `examples/` calls `layout` in its `static`
block with its own views.

## Acceptance criteria

- [ ] A test with a namespaced controller loaded by the app's loader, `layout` in its `static` block and a view of
      its own, fails before the change and renders after it.
- [ ] `controllerPath()` is the namespaced path after load, and the implied layout name follows it.
- [ ] `IdentitiesController` in `examples/devise-gallery` sets its layout in its `static` block.
