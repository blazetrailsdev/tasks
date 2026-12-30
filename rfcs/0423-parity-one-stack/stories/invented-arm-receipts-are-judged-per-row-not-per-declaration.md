---
title: "Judge an @inventedArm receipt by its declaration, not by each skeleton row"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

`staleArmReceipts` (`packages/parity/lib/api-compare/report-arms.ts:338`) judges an `@inventedArm` receipt per skeleton row, and `lint-arm-throws.ts:103` reports every row's answer. One TS declaration can be the pair of two Ruby methods, so it can own two rows. A receipt that only one of them needs then reads as stale on the other: keeping the tag reds one row, and deleting it leaves the other row's arm unreceipted.

trails#12025 fixed the same flaw for `@missingRailsRaise`. `compare.ts` writes `raiseReceiptSite` (the `file:line` that `recordSkeletonBody` keys the body on) onto a row that carries raise receipts, and `staleReceipts` (`lint-raise-messages.ts:141`) merges the rows of one site, taking the lowest unused count per name. `inventedArms` carries no site.

Rows sharing a declaration are common: in the artifact measured on that PR, `activemodel`'s `Model` constructor and `actiondispatch`'s `staleSessionCheckBang` each had two rows with receipts, and `abstractcontroller`'s `allHelpersFromPath` had an owned and an unowned one. All of them agree today, so the gate is green. This is latent.

## Acceptance criteria

- A skeleton row that carries `inventedArms` carries the declaration's site, in one field shared with `missingRailsRaises`.
- `lint-arm-throws.ts` reports an `@inventedArm` receipt as stale only when no row of its declaration needs it.
- Two declarations of one name in one file (two classes) stay separate.
- A test through `compare.ts` covers a file function with an owned and an unowned pair, where only one pair invents the arm. It fails before the change.
- `pnpm parity:api:arms:throws` stays green with no mark raised.
