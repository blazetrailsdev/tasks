---
title: "aasm registers its macro with trails-tsc"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: ["aasm", "activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12124
claim: "2026-12-31T16:58:26Z"
assignee: "aasm-registers-its-macro-with-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

A gem's model macro is typed by the module its package registers under `trails.modelMacros` (`packages/activerecord-cli/README.md:316`), as `packages/paper-trail/lib/model-macros.ts` and `packages/actiontext/lib/model-macros.ts` do. The `aasm` macro (`packages/aasm/lib/aasm.ts:57`, `vendor/aasm/v6.0.0/lib/aasm/aasm.rb:28`) names a model's members from its arguments: `active` / `isActive`-style predicates per state, an event method per event, and a scope per state. It is still hard-coded in `trails-tsc`: `packages/activerecord-cli/lib/type-virtualization/walker.ts:1413` reads the call with `readAasmCall` (`:1900`), and `synthesize.ts:37` writes an `import("@blazetrails/aasm")` type into a package that does not depend on aasm.

The block's `state` and `event` calls are arguments of the block and not of the macro, so the registered function needs the block's calls. `ModelMacro` hands a function argument over as `Symbol.for("@blazetrails/unknown-argument")` today.

## Acceptance criteria

- `packages/aasm/package.json` registers the macro and `walker.ts` / `synthesize.ts` name no `aasm`.
- The members a model gets from `aasm` are unchanged: the `aasm` fixtures of `packages/activerecord-cli/test/type-virtualization` keep their output.
- aasm has a type test under `trails-tsc`: a state predicate and an event typed, a misspelled one an error.
