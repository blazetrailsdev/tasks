---
title: "hashie: un-skip 2 non-permanent skipped tests"
status: blocked
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: hashie-tests
packages:
  - "hashie"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-19T23:55:45Z"
assignee: "autorun-nested-describe-resolves-registered-spec-type"
blocked-by: "operator decision: blocker ruby-compat-hash-answers-enumerable-zip-cycle-and-object-id was closed (new surface for parked specs); Mash needs Hash#object_id/#zip to warn"
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package hashie` on `3d2c9df2a7`).

- `hashie/mash_spec.rb → packages/hashie/test/mash.test.ts:`
  - L166: logs a warning when overriding built-in methods
  - L233: writes to logger when a key is overridden that is not ignored

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package hashie` shows no non-permanent skips in these files.
