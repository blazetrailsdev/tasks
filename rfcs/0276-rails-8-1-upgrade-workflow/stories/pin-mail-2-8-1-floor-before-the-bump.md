---
title: "Retake mail's pin floor on 2.8.1 before the 2.9.0 bump"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11402
claim: "2026-12-13T16:21:23Z"
assignee: "bump-marcel-to-1-1-1"
blocked-by: null
closed-reason: null
---

## Context

Part of the split of `bump-mail-to-2-9-0` (RFC 0276 § 3). mail goes `2.8.1` → `2.9.0`, commit `490fe219712829ce763fd46eea7fbd3d4eaa102d`, in the "Does not fit" shape of trails `vendor/README.md`, "Minor and patch bumps": pin floor, ledgered flip, burn-down, close.

The dry run (`vendor/mail/bump-ledger/reports/mail-2.8.1-2.9.0.2026-12-12.json`, trails branch `bump-dry-run-reports-8-1-4-1`) reports 0 DRIFT but 46 changed methods with no pin. Unpinned methods seed no `drift` ledger row, so the floor comes first. `vendor/README.md`, "The runbook", step 3: a floor for a bump with a ledger merges in its own PR before the flip, because `parity:api:pins:ledger` recomputes the seed from the base branch's pins.

## Acceptance criteria

- [ ] `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source mail` is run with `vendor/sources.ts` still at `2.8.1`.
- [ ] The diff is mail's `parity/body-pins.json` only, additions only.
- [ ] `pnpm parity:bump:dry-run --source mail --ref 2.9.0` is re-run on the new floor; its drift, removed and test row counts, and any red left with the ledger seeded, are in the PR body.
