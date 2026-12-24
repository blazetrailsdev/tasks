---
title: "Vendor flipper v1.5.1 as a vendor source"
status: in-progress
updated: 2026-12-24
rfc: "0407-flipper-gem-port"
cluster: flipper-setup
packages: ["flipper"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11810
claim: "2026-12-24T18:15:36Z"
assignee: "vendor-flipper-source"
blocked-by: null
closed-reason: null
---

## Context

flipper is not vendored. RFC § Design 1 has the entry.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `flipper` at `ref: "v1.5.1"`, with the paths
      in RFC § Design 1 and comparison off, with a reason naming
      `flipper-package-setup`.
- [ ] `pnpm vendor:fetch` populates `vendor/flipper/v1.5.1/`;
      `sources.lock.json` records SHA
      `a744e49a889f569baf8245b33712f308ad623225`.
