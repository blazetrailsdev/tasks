---
title: "thread-local-block-stacks-sibling-async-gap"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11644
claim: "2026-12-21T00:00:31Z"
assignee: "adapter-configure-connection-timeout-recovery-test"
blocked-by: null
closed-reason: null
---

## Context

`IsolatedExecutionState` (`packages/activesupport/src/isolated-execution-state.ts`) keys on
ruby-compat's `Thread.current()`, and one `Thread` holds many in-flight promises, so a
thread-local stack a block pushes and pops interleaves between sibling async blocks.
`Encryption::Contexts` now forks its key per block through `IsolatedExecutionState.fork`.
The same gap remains in:

- `ActiveRecord::NoTouching` (`packages/activerecord/src/no-touching.ts:10`,
  `vendor/rails/v8.0.2/activerecord/lib/active_record/no_touching.rb:22-37`, `apply_to` push/ensure pop);
- `ActiveRecord::Suppressor` registry (`vendor/rails/v8.0.2/activerecord/lib/active_record/suppressor.rb:33-41`);
- `ScopeRegistry` (`packages/activerecord/src/scoping.ts:22`, `scoping.rb` `ScopeRegistry`);
- `ExplainRegistry` (`packages/activerecord/src/explain-registry.ts:50`).

## Acceptance criteria

- [ ] Each block-scoped write above runs its block under `IsolatedExecutionState.fork`
      for its key (or the mechanism `isolated-execution-state-fork-needs-owner-ruling` settles on).
- [ ] A sibling-async-blocks test per stack, as in `encryption/contexts.trails.test.ts`.
