---
title: "tzinfo: un-skip 3 non-permanent skipped tests"
status: done
updated: 2026-12-23
rfc: "0396-package-parity-true-up"
cluster: tzinfo-tests
packages:
  - "tzinfo"
deps:
  - tzinfo-timezone-reads-the-data-source
deps-rfc: []
est-loc: 45
priority: null
pr: trails#11717
claim: "2026-12-23T00:24:39Z"
assignee: "concurrent-migration-error-default-message"
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package tzinfo` on `3d2c9df2a7`).

- `tc_timezone_proxy.rb → packages/tzinfo/test/timezone-proxy.test.ts:`
  - L17: not exist with ${encoding} encoded identifier
  - L39: valid with ${encoding} encoded identifier
  - L43: canonical linked

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package tzinfo` shows no non-permanent skips in these files.
