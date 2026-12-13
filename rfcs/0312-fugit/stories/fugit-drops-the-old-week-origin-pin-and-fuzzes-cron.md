---
title: "Drop fugit's old week-origin test pin and fuzz cron against et-orbi 1.4.0"
status: draft
updated: 2026-12-13
rfc: "0312-fugit"
cluster: null
packages: []
deps:
  - bump-fugit-to-1-12-1
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Left over from trails#11400, which moved et-orbi to 1.4.0 while fugit stayed at 1.11.1.

- et-orbi 1.4.0 moved its reference day from 2019-01-01 to Monday 2018-12-31 (`rweek_ref`, `vendor/et-orbi/v1.4.0/lib/et-orbi/time.rb`), which changes the week a `%` modulo cron fires in. fugit 1.11.1's specs assume the old origin, so `packages/fugit/test/support/spec-helper.ts` sets `EtOrbi.rweekRef = "2018-12-25"`. The gem's 1.11.1 spec helper has no such line. `bump-fugit-to-1-12-1` does not mention the pin in its criteria.
- `scripts/fugit-fuzz/fuzz.ts` loads et-orbi 1.4.0 but its cron surface has not been completed against it. The `eo`, `chronic`, `dur` and `parse` surfaces ran with 0 divergences. The cron surface always runs its whole seed corpus (3593 cases, whatever `--count` says) and did not finish in 100s; the time goes to CPU in the Ruby processes. Modulo weeks are what changed, and they are on that surface.

## Acceptance criteria

- [ ] The `EtOrbi.rweekRef` pin is gone from `spec-helper.ts`, unless fugit 1.12.1's own spec helper sets it, and the fugit tests pass on et-orbi's default origin.
- [ ] `TZ=UTC pnpm tsx scripts/fugit-fuzz/fuzz.ts --surface cron` runs to completion, and each divergence is fixed or filed.
