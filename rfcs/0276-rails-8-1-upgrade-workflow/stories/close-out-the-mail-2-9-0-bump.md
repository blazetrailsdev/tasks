---
title: "Close out the mail 2.9.0 bump: delete the ledger and prune 2.8.1"
status: in-progress
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps:
  [
    "converge-mail-2-9-0-network-delivery",
    "converge-mail-2-9-0-fields-and-parsers",
    "converge-mail-2-9-0-message-body-and-parts",
  ]
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11436
claim: "2026-12-14T15:43:39Z"
assignee: "converge-mail-2-9-0-fields-and-parsers"
blocked-by: null
closed-reason: null
---

## Context

Part of the split of `bump-mail-to-2-9-0` (RFC 0276 § 3). mail goes `2.8.1` → `2.9.0`, commit `490fe219712829ce763fd46eea7fbd3d4eaa102d`, in the "Does not fit" shape of trails `vendor/README.md`, "Minor and patch bumps": pin floor, ledgered flip, burn-down, close.

`vendor/README.md`, "The runbook", step 8, for mail, once the three burn-down stories have merged. No trails release is tagged while a ledger has rows.

## Acceptance criteria

- [ ] `vendor/mail/bump-ledger/mail.json` and `mail.tests.json` are empty and deleted; the reports stay.
- [ ] `pnpm parity:api:pins` shows 0 DRIFT and 0 STALE for mail, and `git grep 'vendor/mail/2.8.1'` finds no citation left.
- [ ] `pnpm vendor:fetch --prune --source mail` is run in the main checkout, then in every other checkout holding its own clone.
