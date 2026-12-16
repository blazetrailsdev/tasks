---
title: "remove-execution-context-empty-pop-trace"
status: draft
updated: 2026-12-16
rfc: "0299-activesupport"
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

trails#11492 adds a temporary `console.trace` to `ExecutionContext::Record#pop`
(`packages/activesupport/lib/execution-context.ts`) when the stack is empty. Rails'
`Record#pop` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/execution_context.rb:21-25`)
has no such branch. It exists to catch the extra pop behind nightly run 49454798258's
Chat Tests red: `FirstRunsControllerTest > create is not vulnerable to race conditions`
threw `TypeError: Cannot read properties of undefined (reading 'Current')` at
`current-attributes.ts:141`, which happens only after `pop` on an empty stack with
`nestable = true`. A double executor complete is one route, not the only one
(`execution_context.rb:105-124`): a `clear` between a push and its pop, `nestable`
turning true after a non-nestable `push` (`railtie.rb:68`, an `on_load` hook), or a
`completeBang` in a different `IsolatedExecutionState` context, where `record` builds a
fresh `Record`. A trace shows the popping caller, not which route it took. It did not reproduce locally in 22 runs.

If an async `to_complete` hook runs before the pop, the trace shows the awaiting
callers (`at async ...`), not the `completeBang` frame itself; read it from those.

## Acceptance criteria

- When a nightly logs "ExecutionContext::Record#pop on an empty stack", find the caller
  making the empty pop from the trace, determine which route above it took, and converge it to Rails.
- Remove the trace branch and its `@inventedArm` receipt so `Record#pop` matches Rails line for line.
- If several weeks of nightlies pass with no trace, remove the branch anyway and record the flake.
