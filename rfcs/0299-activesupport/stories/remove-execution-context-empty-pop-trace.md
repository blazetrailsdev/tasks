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
`current-attributes.ts:141`, which happens only after `pop` on an empty stack
(one more executor complete than run, with `nestable = true`). It did not reproduce locally in 22 runs.

## Acceptance criteria

- When a nightly logs "ExecutionContext::Record#pop on an empty stack", find the caller
  making the extra pop from the trace and converge it to Rails.
- Remove the trace branch and its `@inventedArm` receipt so `Record#pop` matches Rails line for line.
- If several weeks of nightlies pass with no trace, remove the branch anyway and record the flake.
