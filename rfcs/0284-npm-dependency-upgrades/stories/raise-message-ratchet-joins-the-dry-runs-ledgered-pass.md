---
title: "Run the raise-message and visibility ratchets in the bump dry run's ledgered pass and name their rows"
status: draft
updated: 2026-12-29
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The bump dry run runs the candidate a second time with the seed ledgered, but only through `LEDGERED_STEPS` (`packages/parity/lib/bump-dry-run/steps.ts:328-345`). "Raise-message ratchet" is not in that set, although its gate reads the ledger: `skipLedgered(all, (await loadLedgerScope()).pair)` at `packages/parity/lib/api-compare/lint-raise-messages.ts:124`. "Visibility ratchet" is missing the same way (`packages/parity/lib/api-compare/lint-visibility.ts:304`).

So a red raise-message step has two gaps:

- The report shows `n/a` for the ledgered pass, so nobody can tell whether the seed covers it.
- `offLedgerReds` reads only red ledgered steps (`packages/parity/lib/bump-dry-run/dry-run.ts`, `offLedger`), so no row is named. The gate table's summary keeps only `raise-message gate: skipped 0 row(s) on a bump-ledgered pair`.

It happened in the local pagy 43.8.9 → 43.8.17 run for trails#12012: active green, candidate red, ledgered `null`. The likely cause is two `raise ArgumentError` lines upstream adds in the keyset adapters `gem/lib/pagy/classes/keyset/adapters/active_record.rb` and `sequel.rb`; the step log that named the rows was not kept.

This is parity tooling with no Rails counterpart.

## Acceptance criteria

- Every step whose gate reads the bump ledger is in `LEDGERED_STEPS`, the raise-message and visibility ratchets included, and a test in `steps.test.ts` fails when one is missing.
- `offLedgerReds` reads both gates' output: a mark that grew is unaccounted, and the finding's rows are listed with it.
- `report.md` names the rows of every step that is red on the candidate, or the log that holds them, including steps with no ledgered pass.
