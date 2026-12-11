---
title: "bump-dry-run-report-lists-every-off-ledger-red"
status: in-progress
updated: 2026-12-11
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11346
claim: "2026-12-11T13:10:14Z"
assignee: "bump-dry-run-report-lists-every-off-ledger-red"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:bump:dry-run` ends its report with "Rows on a pair the ledger does not hold (the flip PR fixes these)" (`packages/parity/lib/bump-dry-run/dry-run.ts`, built from the new-row attribution). For rails v8.0.5.2 → v8.1.4.1 that section listed two rows, while the ledgered pass had nine red steps. The rest had to be read out of `output/bump-dry-run/rails@v8.1.4.1/steps/ledgered/*.log` by hand for trails#11273: stale `@inventedArm` / `@missingRailsCall` tags, a stale extra-surface mark, stale class-path tables, eleven rails-private visibility flips (bodies unchanged, so no pin drifted and no row is seeded), and a stale assertion receipt on a test the new tree removes (the tests ledger has `changed` and `moved` rows only).

## Acceptance criteria

- The report lists every red row of the ledgered pass that no ledger row holds, per step, each with the command or edit that clears it (tighten, regenerate, delete the tag, autofix).
- A Rails-private visibility flip on an unchanged body is either seeded as a ledger row of its own kind or listed there with its fix; the same for an assertion receipt on a removed test.
- A ledgered pass whose only reds are listed flip fixes is told apart, in the report, from one with a red nothing accounts for.
