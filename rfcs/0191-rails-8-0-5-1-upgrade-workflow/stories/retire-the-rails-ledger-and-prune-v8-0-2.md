---
title: "Close out: the Rails ledger is empty and deleted, v8.0.2 is pruned, the floor is retaken at v8.0.5.2"
status: blocked
updated: 2026-12-02
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: close
packages: [scripts]
deps:
  - generate-the-rails-8-0-5-1-burn-down-stories
  - reread-the-recited-rails-citations-against-v8-0-5-1
  - document-the-minor-bump-runbook
  - mirror-the-v8-0-5-2-activerecord-test-schema-models-and-fixtures
  - trailties-five-assertion-receipts-cite-no-ratified-section
deps-rfc: []
est-loc: 50
priority: null
pr: trails#10987
claim: "2026-12-01T22:26:38Z"
assignee: "retire-the-rails-ledger-and-prune-v8-0-2"
blocked-by: "Waiting on two operator actions: (1) run pnpm vendor:fetch --prune --source rails in the main checkout, after the 184 pre-flip worktrees that symlink vendor/rails/v8.0.2 are rebased or removed; (2) rule on the 'no baseline wider than at the rails-8.0.2 tag' criterion for module-count-mark (75 to 84, approved 2026-11-24) and the 16 added assertion receipts, 5 of which are tracked by trailties-five-assertion-receipts-cite-no-ratified-section. Everything else landed in trails#10987."
closed-reason: null
---

## Context

RFC § 3 rule 6 and § Verification. It waits on the generated burn-down RFC,
which cannot be named in `deps-rfc` until it has a number; add that edge with
`tasks set-deps-rfc` when it does.

## Acceptance criteria

- [ ] `scripts/parity/bump-ledger/rails.json` has no rows and is deleted.
- [ ] `pnpm parity:api:pins` reports 0 DRIFT and 0 STALE at `v8.0.5.2`; pairs
      matched during the burn-down are pinned with
      `pnpm parity:api:pins:all`, leaving 0 unpinned in the Rails packages.
- [ ] `git grep 'vendor/rails/v8\.0\.2'` is empty.
- [ ] No call, argument, ruby-compat-call, parameter, block, arm,
      extra-surface or assertion baseline or mark is wider than at the
      `rails-8.0.2` tag. The PR body shows the comparison per file.
- [ ] `pnpm vendor:fetch --prune --source rails` is run in the main checkout,
      and the runbook names it as the step every other checkout runs.
- [ ] The RFC's Changelog records the dates of the flip, the tag and the
      close, and the final `parity:api` / `parity:test` rows.

## Definition of done

Deleting ledger rows whose units were not re-verified does not close this
story; the ledger gate's stale check is what proves each one.
