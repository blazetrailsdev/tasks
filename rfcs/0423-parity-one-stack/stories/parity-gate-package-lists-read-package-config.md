---
title: "parity-gate-package-lists-read-package-config"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: default-on
packages:
  - "parity"
deps: ["parity-gates-default-on-with-exemptions"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11825
claim: "2026-12-24T22:14:58Z"
assignee: "class-paths-local-regen-drops-new-modules"
blocked-by: null
closed-reason: null
---

## Context

Gate enrollment hard-coded in `packages/parity/lib`:
`api-compare/arm-throw-mark.ts:55` and `api-compare/param-name-mark.ts:31`
(`GATED_PACKAGES`), `api-compare/extra-surface-mark.ts:142-237`
(`COUNTED_PACKAGES`, `TAGGED_ONLY_PACKAGES`, `ROWLESS_PACKAGES`,
`GATED_PACKAGES`, `INLINED_FROM_PACKAGES`, `UNGATED_ALLOWED_PACKAGES`),
`api-compare/lint-inlined-from.ts:56` (`MISSING_TAG_PACKAGES`),
`api-compare/class-paths.ts:59` (`SEATED_PACKAGES`),
`test-compare/compare.ts:100` (`GATE_ENFORCED_PACKAGES`),
`api-compare/extra-surface.ts:2096` (`OWN_MOVED_CREDIT_PACKAGES`). Lists that
describe build structure rather than gating (`changed.ts:21`
`SHARED_PACKAGES`, `ar-closure.ts`, `assert-packages-built.ts:9`) stay.

## Acceptance criteria

- Each gating list above is derived from the package configs' `exempt` (or a
  per-package setting where the list carries a mode, as `extra-surface-mark`'s
  do), defaulting to on.
- No gate's enrolled set changes; verified by diffing computed sets against
  main's constants.
- May split per gate family if it exceeds one PR.
