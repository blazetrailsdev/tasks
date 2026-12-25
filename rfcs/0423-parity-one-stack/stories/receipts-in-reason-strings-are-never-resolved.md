---
title: "receipts-in-reason-strings-are-never-resolved"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11840
claim: "2026-12-25T03:15:17Z"
assignee: "arity-pool-compares-a-getter-with-a-dependency-homonym"
blocked-by: null
closed-reason: null
---

## Context

`scanReceipts` (`scripts/stale-story-references.ts`) resolves each `CONVERGEABLE <story-id>` held in a
comment, and `staleExemptions` in the same file resolves the ones in a parity config's `exempt`. An id
inside a `reason` string is read by neither, so a typo or a landed story passes there:

- assertion receipts: `packages/addressable/parity.config.ts:858` and `:864`,
  `packages/autolink/parity/assertion-receipts.ts:10`;
- `call-mismatches-exclude` rows:
  `packages/activesupport/parity/call-mismatches-exclude/activesupport/code-generator.json`,
  `.../activesupport/file-update-checker.json`,
  `packages/solid-queue/parity/call-mismatches-exclude/solid-queue/recurring-task/arguments.json`.

Found in the review of trails#11805. No Rails counterpart; this is the repo's own tooling.

## Acceptance criteria

- A `reason` in an assertion receipt or a `call-mismatches-exclude` row whose `CONVERGEABLE` id names no
  story, or one that is done or closed, fails with its file and id.
- Prose that only mentions the word (a gate's own error text, test fixtures) is not read as a receipt.
- Whatever of the rows above is stale on the day is converged or re-receipted.
- Tests cover a resolving, a missing and a landed id.
