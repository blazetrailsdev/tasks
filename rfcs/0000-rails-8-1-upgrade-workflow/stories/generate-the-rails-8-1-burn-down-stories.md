---
title: "Generate and file the Rails 8.1.4.1 burn-down stories"
status: draft
updated: 2026-12-04
rfc: "0000-rails-8-1-upgrade-workflow"
cluster: post-flip
packages: [parity]
deps: [flip-the-rails-ref-to-v8-1-4-1]
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails' `vendor/README.md` step 6 and RFC 0191's
`generate-the-rails-8-0-5-1-burn-down-stories`. Before generating, run
`pnpm parity:test -- --missing` at `v8.1.4.1`: the generator refuses a
comparison without the list
(`bump-ledger-misses-tests-added-outside-ledgered-files`).

## Acceptance criteria

- [ ] A burn-down RFC is opened and `pnpm parity:bump:stories --source rails
    --from v8.0.5.2 --to v8.1.4.1 …` writes its stories, filed with
      `--title`.
- [ ] Every test added upstream between the two refs that
      `parity:test --missing` reports appears in some story.
- [ ] The ledger rows carry their story ids.
