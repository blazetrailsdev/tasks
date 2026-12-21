---
title: "scope-and-explain-registry-sibling-async-fork"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11665
claim: "2026-12-21T13:10:44Z"
assignee: "ar-test-boot-sets-base-logger"
blocked-by: null
closed-reason: null
---

## Context

`thread-local-block-stacks-sibling-async-gap` forked `NoTouching.apply_to` and `Suppressor#suppress` through `IsolatedExecutionState.fork` (`packages/activesupport/lib/isolated-execution-state.ts`). Two stacks from that story remain, because `fork` stores `rbObjDup` of the key's value and neither value dups into an isolated copy:

- `ScopeRegistry` (`packages/activerecord/lib/scoping.ts:13`, `vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping.rb` `ScopeRegistry`). Its three stores are `WeakMap`s keyed by model, and Rails' are Hashes keyed by `model.name` (`scoping.rb` `ScopeRegistry#initialize`). A dup shares the WeakMaps, and a WeakMap cannot be copied. `Relation#_scoping` (`packages/activerecord/lib/relation.ts:1896`, `relation.rb:1393-1407`) also receives a `registry` captured before any fork, so it has to read the forked registry inside the block.
- `ExplainRegistry` (`packages/activerecord/lib/explain-registry.ts:57`, `explain_registry.rb:60-84`). `#queries` is a JS private field that `rbObjDup` does not copy, and the parent's `queries` array would be shared by sibling forks. Its block writer is `collectingQueriesForExplain` (`packages/activerecord/lib/explain.ts:12`, `explain.rb:9-15`).

## Acceptance criteria

- [ ] `ScopeRegistry` stores converge to Rails' name-keyed Hashes, so a dup is an isolated copy. `_scoping` and `collectingQueriesForExplain` run their blocks under `IsolatedExecutionState.fork` for `active_record_scope_registry` / `active_record_explain_registry`.
- [ ] A sibling-async-blocks test per stack, as in `no-touching.trails.test.ts`.
