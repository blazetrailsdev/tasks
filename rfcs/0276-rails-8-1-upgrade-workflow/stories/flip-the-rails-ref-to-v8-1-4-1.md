---
title: "Flip the rails ref to v8.1.4.1: lockfile, seeded ledger, recite, regenerated artifacts, gem versions"
status: blocked
updated: 2026-12-08
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: flip
packages:
  [
    parity,
    arel,
    activemodel,
    activerecord,
    activesupport,
    actionpack,
    actionview,
    activejob,
    actioncable,
    actionmailer,
    activestorage,
    actionmailbox,
    actiontext,
    trailties,
  ]
deps:
  - rails-8-1-entry-checks
  - bump-ledger-skips-removed-units-in-surface-gates
  - querying-with-takes-object-with-block
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11259
claim: "2026-12-08T12:24:26Z"
assignee: "bump-dry-run-candidate-arms-tested"
blocked-by: "waits on bump-ledger-skips-removed-units-in-surface-gates and querying-with-takes-object-with-block; flip work is on trails#11259"
closed-reason: null
---

## Context

RFC § 1, RFC 0191 § 3 "What the flip PR contains", and trails'
`vendor/README.md` § "Upgrading a source (bumping `ref`)" steps 3 and 4.
Target: `rails` `v8.1.4.1`, commit `3f290b759c8e2ffe7c257951b1255740751355e4`
(the annotated tag object is `40179933e3c8…`). RFC 0191's flip
(trails#10554) is the worked example.

## Acceptance criteria

- [ ] `vendor/sources.lock.json` locks `v8.1.4.1`; `pnpm vendor:mirrors`
      rewrites every package's `mirrors`.
- [ ] The ledger (`rails.json`, `rails.tests.json`) is seeded from the
      dry run with `parity:api:pins:ledger`; the ledger gate is green.
- [ ] `pnpm vendor:recite` runs as its own commit, its `--check` list saved
      as `rails-v8.0.5.2-v8.1.4.1.recite-check.txt` first.
- [ ] `pnpm parity:api:inlined:fix`, the regenerated manifests and the
      schema-parity `Gemfile` are committed; every `gem-version.ts` reads
      `8.1.4.1`.
- [ ] Every gate is green with the seed ledgered, including the three the dry run does not run
      (models comparison, AR-closure guard, class-path gate); a red outside
      the ledger is fixed in this PR, never baselined.
- [ ] The `SerializeCastValue#initialize` segment is removed from
      `NormalizedValueType`'s constructor, and the off-ledger rows RFC § 2
      assigns to the flip are fixed.
