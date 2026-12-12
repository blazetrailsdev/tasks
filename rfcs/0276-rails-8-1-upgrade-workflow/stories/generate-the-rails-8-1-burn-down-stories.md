---
title: "Generate and file the Rails 8.1.4.1 burn-down stories"
status: in-progress
updated: 2026-12-12
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: post-flip
packages: [parity]
deps: [flip-the-rails-ref-to-v8-1-4-1]
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11372
claim: "2026-12-12T00:29:11Z"
assignee: "converge-8-1-test-fixtures-and-models"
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
- [ ] The burn-down RFC sets `max-est-loc` with prose justifying it
      (RFC § 2: about 40–60 PRs, one per package, the LOC ceiling waived).
- [ ] The generator's `--config` splits activerecord by subsystem
      (RFC 0191's `burn-down-generator-rails-dep-graph-and-splits`), and
      activesupport, actiondispatch and trailties where they exceed
      `splitThreshold`; the split output is checked by hand before filing.
- [ ] The ledger rows carry their story ids.
