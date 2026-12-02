---
title: "Bump the rake source to 13.3.0, the version Rails v8.0.5.2's Gemfile.lock resolves"
status: in-progress
updated: 2026-12-02
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10995
claim: "2026-12-02T00:56:00Z"
assignee: "bump-rake-to-13-3-0"
blocked-by: null
closed-reason: null
---

## Context

The dependent-source rule (trails `vendor/README.md`, runbook step 1) moves
every other source to what the target Rails `Gemfile.lock` resolves.
`vendor/rails/v8.0.5.2/Gemfile.lock:465` resolves `rake (13.3.0)`; at
`v8.0.2` the same lock resolved `rake (13.2.1)` (line 455). trails still pins
`ref: "v13.2.1"` for the `rake` source (`vendor/sources.ts`, the `rake`
entry), and `size-and-sequence-the-dependent-source-bumps` did not list rake,
so no bump story exists. Found while re-reading the `vendor/rails/v8.0.2`
citations for `retire-the-rails-ledger-and-prune-v8-0-2`; the comment above
the pin now cites the v8.0.5.2 line and names this story.

## Acceptance criteria

- [ ] `pnpm parity:bump:dry-run --source rake --ref v13.3.0` is run and its
      report committed under `scripts/parity/bump-ledger/reports/`.
- [ ] The `rake` source's `ref` is `v13.3.0`, `vendor/sources.lock.json` is
      re-locked, and `pnpm vendor:mirrors` / `pnpm vendor:recite` are run, by
      the runbook's fits-one-PR shape (pin floor first with
      `body-pins.ts --pin-all --source rake`).
- [ ] Every drifted `@blazetrails/rake` body is re-read against v13.3.0,
      converged and re-pinned; `pnpm parity:api:pins` shows 0 DRIFT and 0
      STALE, and no `rake` ledger file is left.
- [ ] The comment above the pin in `vendor/sources.ts` no longer names this
      story.
