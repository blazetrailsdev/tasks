---
title: "call-args-naming-actionview-listen-enroll"
status: in-progress
updated: 2026-12-15
rfc: "0280-package-owned-parity-config"
cluster: null
packages:
  - "parity"
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11478
claim: "2026-12-15T16:50:12Z"
assignee: "call-args-naming-actionview-listen-enroll"
blocked-by: null
closed-reason: null
---

## Context

actionview and listen are the two framework and gem units still exempt from `callArgsNaming` with rows to converge (`exempt` in `packages/actionview/parity.config.ts` and `packages/listen/parity.config.ts`, RFC 0280). `namingFindings` (`packages/parity/lib/api-compare/lint-call-args.ts`) over a full artifact at trails `3a5bca9e95` reports:

- actionview: 63 rows, starting with `stale-receipt` rows for `@missingRailsName` tags that match no row any more: `buffers.ts toString rawBuffer`, `helpers/atom-feed-helper.ts entry xml`, `helpers/tags/base.ts tagId methodName` / `objectName`, `helpers/tags/check-box.ts isChecked checkedValue`, and the same shape through `helpers/tags/*.ts`. A stale receipt is deleted.
- listen: 3 `unreceipted` rows in `packages/listen/lib/queue-optimizer.ts`, `_reinterpretRelatedChanges` (one) and `isEditorModified` (two), each a `silenced?` call whose Ruby argument is `Pathname(...)` (`vendor/listen/*/lib/listen/queue_optimizer.rb`).

## Acceptance criteria

- Neither config exempts its unit from `callArgsNaming`; `pnpm parity:api:calls:args` is green.
- Rows are closed by renaming or by deleting the stale tag. `@missingRailsName` is used only where `classifyPair` files the pair permanent.
