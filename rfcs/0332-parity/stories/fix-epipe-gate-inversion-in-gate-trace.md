---
title: "Delete the unused scripts/phase-g-hunt, the last grep -q pipe under pipefail"
status: draft
updated: 2026-08-27
rfc: "0332-parity"
cluster: null
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`echo "$list" | grep -q …` under `set -o pipefail` can report failure because the pattern matched: `grep -q` exits early and `echo` takes EPIPE. trails#7132 fixed that in `ci.yml`, and `scripts/ci/gate-trace.sh` has been rewritten since, with a test in `scripts/ci-suite-coverage.test.ts:1251`.

One copy is left: `scripts/phase-g-hunt/classify.sh:40`. That script has no use any more. It classifies `this.adapter = adapter` sites, and `packages/activerecord/test` has none. Only `scripts/ci/plan.mjs:64` names its directory.

## Acceptance criteria

- `scripts/phase-g-hunt/` is deleted and `phase-g-hunt` leaves the pattern in `scripts/ci/plan.mjs:64`.
- `pnpm vitest run scripts/ci-suite-coverage.test.ts` passes.
