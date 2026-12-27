---
title: "Move AbstractController.eager_load! and Session.resolve_store to the files that mirror their Rails root files"
status: draft
updated: 2026-12-27
rfc: "0291-actionpack"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two module methods that Rails defines in actionpack's root files are ported in `packages/actionpack/lib/namespaces.ts`, which mirrors no Rails file:

- `AbstractController.eager_load!`, `vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller.rb:27-35`, is seated at `packages/actionpack/lib/namespaces.ts:244`.
- `ActionDispatch::Session.resolve_store`, `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch.rb:113`, is assigned at `packages/actionpack/lib/namespaces.ts:220`.

`parity:api` does not show this, because `vendor/sources.ts` gives the `abstractcontroller` and `actiondispatch` packages no `libEntryFile`, so neither root file is read. trails#11914 fixed the same shape for `active_model.rb`: the method moved to `packages/activemodel/lib/active-model.ts`, the module object stayed in `namespaces.ts`, and the entry file was declared.

Converged shape: `eagerLoadBang` is seated in `packages/actionpack/lib/abstract-controller.ts` (new) and `resolveStore` in `packages/actionpack/lib/action-dispatch.ts` (exists), each with `Object.defineProperty(Mod, "name", { value: fn })`, which `parity:api` credits to the file of the call since trails#11914.

## Acceptance criteria

- [ ] Both methods sit in the file that mirrors their Rails file, and the module objects stay in `namespaces.ts`.
- [ ] `abstract-controller.ts` is loaded by the package's entry points, and a bundler keeps it.
- [ ] `libEntryFile` is `actionpack/lib/abstract_controller.rb` for `abstractcontroller` and `actionpack/lib/action_dispatch.rb` for `actiondispatch`. `parity:api` shows a row for each, matched to those files without a file override.
- [ ] No actionpack package loses a credited method, and `pnpm parity:api:extra:gate` passes.
