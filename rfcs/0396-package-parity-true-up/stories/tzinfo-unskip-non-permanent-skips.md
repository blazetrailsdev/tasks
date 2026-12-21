---
title: "tzinfo: un-skip 3 non-permanent skipped tests"
status: blocked
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: tzinfo-tests
packages:
  - "tzinfo"
deps:
  - tzinfo-timezone-reads-the-data-source
deps-rfc: []
est-loc: 45
priority: null
pr: null
claim: "2026-12-20T19:56:12Z"
assignee: "parity-ruby-extractor-c-ext-superclass"
blocked-by: "needs tzinfo-timezone-reads-the-data-source (Timezone#now/strftime/to_local/current_period_and_time and DataSource-backed Timezone.get); un-skipping 'not exist' alone grows the assertion ratchet"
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
