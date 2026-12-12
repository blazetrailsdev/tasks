---
title: "Close out: the Rails ledger is empty and deleted, v8.0.5.2 is pruned, the retrospective is written"
status: claimed
updated: 2026-12-12
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: close
packages: [parity]
deps:
  [
    generate-the-rails-8-1-burn-down-stories,
    reread-the-recited-rails-citations-against-v8-1-4-1,
    tag-rails-8-0-5-2-on-the-flip-parent,
  ]
deps-rfc:
  - 0377-rails-8-1-4-1-burn-down
est-loc: 50
priority: null
pr: null
claim: "2026-12-12T00:29:11Z"
assignee: "converge-8-1-test-fixtures-and-models"
blocked-by: null
closed-reason: null
---

## Context

RFC § Verification and RFC 0191's `retire-the-rails-ledger-and-prune-v8-0-2`.
Wait on the generated burn-down RFC with `tasks set-deps-rfc` once it has a
number.

## Acceptance criteria

- [ ] The ledger has no rows and is deleted; `pnpm parity:api:pins` reports 0
      DRIFT and 0 STALE at `v8.1.4.1`.
- [ ] `git grep 'vendor/rails/v8\.0\.5\.2'` is empty.
- [ ] No baseline or mark is wider than at the `rails-8.0.5.2` tag.
- [ ] `pnpm vendor:fetch --prune --source rails` runs in the main checkout.
- [ ] A retrospective and dated Changelog entry are added to this RFC, as RFC
      0191's was.
