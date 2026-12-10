---
title: "package-parity-config-owns-marks-and-source"
status: in-progress
updated: 2026-12-10
rfc: "0280-package-owned-parity-config"
cluster: config
packages:
  - "parity"
deps: ["per-package-parity-config"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11332
claim: "2026-12-10T16:47:09Z"
assignee: "package-parity-config-owns-marks-and-source"
blocked-by: null
closed-reason: null
---

## Context

Marks and baselines already sit in `packages/<pkg>/parity/*.json`, but which
files a gate reads, and the package's vendored source (`SOURCES` in
`vendor/sources.ts`), are named from `packages/parity` and the root config.

## Acceptance criteria

- A package config names its vendored source (gem and version) and the mark
  files its gates read; the root `sources` is collected from them or checked
  against them.
- No gate locates a package's mark by a hard-coded path list.
