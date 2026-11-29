---
title: "Burn down returns-block-mark: return the block's value where Rails does"
status: in-progress
updated: 2026-11-29
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#10904
claim: "2026-11-29T16:13:44Z"
assignee: "converge-returns-block-nested-final-yield-pairs"
blocked-by: null
closed-reason: null
---

## Context

`scripts/api-compare/returns-block-mark.json` was seeded by trails#10874 at 165 matched pairs where Rails returns its block's value and the port returns `void` / `Promise<void>` (`pnpm parity:api:returns --gate` lists them). The largest: activerecord 34, trailties 24 (`application.rb` / `railtie.rb` `rake_tasks`, `console`, `runner`, `generators`, `server`; `railtie/configuration.rb` `before_*` / `after_*`), actiondispatch 13, activesupport 11. `with_lock` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/locking/pessimistic.rb:92-99`) is the converged shape.

## Acceptance criteria

- [ ] Each listed pair returns its block's value as the Rails body does, or the row is shown to be a detector false positive and the detector is narrowed.
- [ ] `pnpm parity:api:returns --gate --tighten` writes each package's mark down; per-package PRs are fine.
