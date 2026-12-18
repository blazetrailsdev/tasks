---
title: "actionpack: un-skip 2 non-permanent skipped tests (actiondispatch)"
status: in-progress
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: actionpack-tests
packages:
  - "actionpack"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11563
claim: "2026-12-18T21:40:20Z"
assignee: "actionpack-api-callbacks"
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package actiondispatch` on `3d2c9df2a7`).

- `dispatch/cookies_test.rb → packages/actionpack/test/action-dispatch/dispatch/cookies.test.ts:`
  - L914: rotating signed cookies digest
- `dispatch/debug_exceptions_test.rb → packages/actionpack/test/action-dispatch/dispatch/debug-exceptions.test.ts:`
  - L439: rescue with suggestions

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package actiondispatch` shows no non-permanent skips in these files.
