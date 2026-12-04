---
title: "vendor:fetch --prune removes the pre-versioned flat layout and stray bump-ledger output"
status: in-progress
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11108
claim: "2026-12-04T17:45:11Z"
assignee: "bump-ledger-misses-tests-added-outside-ledgered-files"
blocked-by: null
closed-reason: null
---

## Context

`pnpm vendor:fetch --prune --source rails` (vendor/fetch.ts) only removes
inactive `v*/` version directories. In the main checkout on 2026-12-04 it reported
"no inactive version directories" while `vendor/rails/` still held the old
unversioned 8.0.2 checkout (`RAILS_VERSION` = 8.0.2, `Gemfile.lock`,
`rails.gemspec`, `Rakefile`, dotfiles), which had to be deleted by hand
(trails#11085 review). A `vendor/rails/bump-ledger/` directory
(`rails.stories.json`, `reports/`), written that same day, also sat beside
`v8.0.5.2/`. Something writes ledger output under the vendor tree instead of
`packages/parity/lib/bump-ledger/`.

## Acceptance criteria

- [ ] `--prune` removes any top-level entry under `vendor/<source>/` other than
      the active `v<ref>/` directory, and names what it removed.
- [ ] Find the writer of `vendor/rails/bump-ledger/` and point it at
      `packages/parity/lib/bump-ledger/`, or document why it belongs there.
- [ ] A test in vendor/fetch.test.ts covers a flat-layout leftover.
