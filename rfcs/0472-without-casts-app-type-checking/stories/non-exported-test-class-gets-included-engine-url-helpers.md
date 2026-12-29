---
title: "non-exported-test-class-gets-included-engine-url-helpers"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12011
claim: "2026-12-29T04:15:59Z"
assignee: "add-delivery-method-is-callable-on-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

A test class gets an engine's route helpers at run time from
`include(this, constGet(Object, "Bukkits::Engine").routes().urlHelpers())`, as in
`vendor/rails/v8.1.4.1/railties/lib/rails/generators/test_unit/scaffold/templates/functional_test.rb.tt`.
`includedEngines` in `packages/trails-tsc/lib/build-views.ts` types them by a module augmentation in
`routes-augmentation.d.ts`, and a module augmentation reaches only an exported class. A test class
that is not exported gets no engine helpers, so its calls fail the type check though they work at
run time. Adding `export`, which the generated tests have, is the workaround. The type virtualizer
(`modelsPlugins`, `packages/trails-tsc/lib/models-plugins.ts`) rewrites source and could merge an
interface into the file itself.

## Acceptance criteria

- A non-exported test class that includes an engine's `urlHelpers()` type-checks when it calls them.
- A test class that does not include them still fails.
