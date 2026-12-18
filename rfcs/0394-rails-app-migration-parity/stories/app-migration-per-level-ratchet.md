---
title: "Per-app only-shrink ratchet with per-level floors"
status: draft
updated: 2026-12-18
rfc: "0394-rails-app-migration-parity"
cluster: app-tooling
packages: [parity, app-parity]
deps:
  [
    app-migration-level-taxonomy-and-report,
    report-and-floors,
    writebook-adopts-app-parity,
    writebook-parity-app-in-ci,
  ]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0263 `report-and-floors` adds per-surface floors and `--write-floors`.
Writebook's CI floor is `--min-api` / `--min-tests`
(`app-compare.ts:16`).

## Acceptance criteria

- [ ] Floors are `levels.<name>.floor` in the app's `parity.config.ts`;
      `--write-floors` rewrites only those keys, preserving the rest of the
      file.
- [ ] Each level's exclusion count is ratcheted only-shrink beside its floor:
      a run with more exclusions than recorded fails, naming the new entries,
      until `--write-floors --accept-exclusions` records them. Removing an
      exclusion lowers the recorded count automatically on the next
      `--write-floors`.
- [ ] A run fails when any level falls below its floor; `--write-floors` only
      raises floors.
- [ ] A drop in a level reports the items that regressed, not just the number.
- [ ] Writebook's CI step uses per-level floors.
- [ ] Opt-in: with no `floor` keys and no `ratchet: true` in the config, the
      run reports and exits 0; nothing fails until the app turns it on.
