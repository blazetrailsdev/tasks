---
title: "returns-block-mark-burndown-remaining"
status: in-progress
updated: 2026-11-30
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10935
claim: "2026-11-30T10:58:37Z"
assignee: "returns-block-mark-burndown-remaining"
blocked-by: null
closed-reason: null
---

## Context

trails#10904 extended `returns_block?` (`scripts/api-compare/extract-ruby-api.rb`), dropped iterator and `&:sym` false positives, and tightened `scripts/api-compare/returns-block-mark.json` from 165 to 83 pairs. The remaining marks are activerecord 33, activesupport 11, actiondispatch 11, actioncable 7, activejob 6, thor 2, actioncontroller 2, trailties 4, rack 3, activemodel 1, activestorage 1, mail 1 and rake 1. `pnpm parity:api:returns --gate` lists every pair. Examples:

- `connection_adapters/abstract/transaction.rb:122-123` `before_commit` / `after_commit`
- `transactions.rb` `after_*_commit` → `set_callback`
- `migration.rb` `revert` / `reversible` / `create_table`
- `current_attributes.rb:144-151`

## Acceptance criteria

- [ ] Each listed pair returns its block's value as the Rails body does. Otherwise the row is shown to be a detector false positive and the detector is narrowed.
- [ ] `pnpm parity:api:returns --gate --tighten` writes each package's mark down. Per-package PRs are fine.
