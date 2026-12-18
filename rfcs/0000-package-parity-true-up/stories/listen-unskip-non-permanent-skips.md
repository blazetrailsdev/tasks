---
title: "listen: un-skip 2 non-permanent skipped tests"
status: ready
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: listen-tests
packages:
  - "listen"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package listen` on `3d2c9df2a7`).

- `lib/listen/monotonic_time_spec.rb → packages/listen/test/listen/monotonic-time.test.ts:`
  - L26: returns the floating point Time.now
  - L31: returns the floating point Time.now

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package listen` shows no non-permanent skips in these files.
