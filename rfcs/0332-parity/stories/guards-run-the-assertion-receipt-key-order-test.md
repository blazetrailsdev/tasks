---
title: "The assertion-receipt key order is checked before the push, not only in full CI"
status: draft
updated: 2026-12-25
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/test/test-compare/assertion-receipts.test.ts:74` ("keeps each package file's keys sorted") holds the keys of every `packages/<pkg>/parity/assertion-receipts.ts` in sorted order. It runs only in CI's Repo Checks job, which a draft PR skips.

trails#11837 added two receipts in the wrong order. `pnpm parity:changed`, `pnpm guards`, the pre-commit hook and draft CI all passed, and the failure appeared only after the PR was marked ready, costing a full CI run and a review round.

`pnpm guards` runs the tests named in `packages/parity/lib/guards.json`, "each one compares a hand-kept list with the tree" (`docs/parity-gates.md`, "Hand-kept lists"), and does not name this one. The file takes about 5 seconds to run.

## Acceptance criteria

- An out-of-order key in a package's `assertion-receipts.ts` fails a check that runs locally before the push: `pnpm guards` through a `guards.json` row, or `parity:changed` when that file is in the diff.
- `CLAUDE.md`'s step for that check covers an edit to `assertion-receipts.ts`.
