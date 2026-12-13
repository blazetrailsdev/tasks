---
title: "test-unit-scaffold-templates-use-module-namespacing"
status: in-progress
updated: 2026-12-13
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11389
claim: "2026-12-13T02:10:15Z"
assignee: "test-unit-scaffold-templates-use-module-namespacing"
blocked-by: null
closed-reason: null
---

## Context

Rails' scaffold test templates wrap the test class in `module_namespacing`
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/test_unit/scaffold/templates/functional_test.rb.tt:3,54`,
`api_functional_test.rb.tt:3,40`, `system_test.rb.tt:3,48`), and inside an engine include
`Engine.routes.url_helpers` relative to that namespace (`functional_test.rb.tt:5-8`).

trails' templates (`packages/trailties/lib/generators/test-unit/scaffold/templates/functional_test.ts.tt`,
`api_functional_test.ts.tt`, `system_test.ts.tt`, moved off inline functions in trails#11284 with their
output unchanged) do not call `this.moduleNamespacing`. They compute `namespaceDirs`, `namespace`,
`modulePath` and `root` by hand, seat the class with `constSet(constGet(Object, "<path>"), …)` and import
the engine by relative path. The sibling `test-unit/controller/templates/functional_test.ts.tt` does wrap
its class in `this.moduleNamespacing(() => { … })`. `Base#wrapWithNamespace`
(`packages/trailties/lib/generators/base.ts`) emits `export namespace <Name> { … }`, so the `describe`
block's references to the class need the namespace too.

## Acceptance criteria

- [ ] Each of the three templates wraps its class in `this.moduleNamespacing`, as the Rails template does,
      and the hand-computed namespace locals that only stood in for it are gone.
- [ ] A scaffold generated inside a mountable engine still type-checks and its generated tests run.

## Where the rest went (trails#11389)

The second criterion (the generated tests run inside a mountable engine) is owned by
`generated-module-wrap-is-not-erasable-syntax` (RFC 0142): the engine's `lib/` does not load under
Node until that lands.
