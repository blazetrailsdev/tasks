---
title: "rack-session: un-skip 1 non-permanent skipped tests"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: rack-session-tests
packages:
  - "rack-session"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11624
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package rack-session` on `3d2c9df2a7`).

- `spec_session_abstract_id.rb → packages/rack-session/test/abstract-id.test.ts:`
  - L29: should warn when subclassing

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package rack-session` shows no non-permanent skips in these files.
