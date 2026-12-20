---
title: "connection-pool: define ForkTracker only under the fork guard"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11624
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: null
closed-reason: null
---

## Context

`vendor/connection_pool/v3.0.3/lib/connection_pool/fork.rb:2-35` defines `module ForkTracker` only inside `if Process.respond_to?(:fork)`. On the else (JRuby) arm, `fork.rb:36-40`, `ConnectionPool::ForkTracker` does not exist. `packages/connection-pool/lib/fork.ts:7` defines `export const ForkTracker` at module level instead. Only `ConnectionPool.ForkTracker = ForkTracker` and the `prepend` sit inside the guard.

A guarded `export let ForkTracker` assigned inside the `if` was tried in trails#11602. ruby-compat's `Process` has no `fork`, so on Node the guard never runs. The class-paths gate (`packages/parity/lib/api-compare/class-paths.ts`, `checkSeatedPaths`) then fails with `constGet raised uninitialized constant ConnectionPool::ForkTracker`, because it requires every paired module to resolve in the running process.

## Acceptance criteria

- [ ] The class-paths gate accepts a constant whose Ruby definition sits under a runtime guard that is false on Node, and records it as residue. It does not red on it.
- [ ] `fork.ts` defines `ForkTracker` only inside the `if` arm, as `fork.rb:27-35` does, and `parity:api --package connection-pool` still credits `ForkTracker#_fork`.
- [ ] `pnpm parity:changed` is green.
