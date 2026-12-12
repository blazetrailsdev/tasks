---
rfc: "0000-rails-8-1-4-1-burn-down"
title: "Rails 8.1.4.1 burn-down: re-verify every drifted body and port every upstream test change"
status: active
created: 2026-12-11
updated: 2026-12-11
owner: "@deanmarano"
packages:
  - "arel"
  - "activemodel"
  - "activesupport"
  - "activerecord"
  - "actionpack"
  - "actionview"
  - "actioncable"
  - "activejob"
  - "actionmailer"
  - "activestorage"
  - "actionmailbox"
  - "actiontext"
  - "trailties"
max-est-loc: 3000 # each story owns a whole package or subsystem of the bump; see "The LOC ceiling"
clusters:
  - burn-down
priority: 4
---

<!-- Unnumbered until merge. -->

# RFC — Rails 8.1.4.1 burn-down

## Summary

The Rails source of truth moved from `v8.0.5.2` to `v8.1.4.1` under RFC 0276
(`0276-rails-8-1-upgrade-workflow`), with every drifted or removed body pin and
every changed test parked in the bump ledger
(`vendor/rails/bump-ledger/rails.json`, `rails.tests.json` in trails). This RFC
holds the 38 stories that empty that ledger, one per package or subsystem.

## Motivation

A ledger row is a body the port has not re-verified against the new Rails.
Until each is re-read, re-ported where it changed, and re-pinned, the gates
skip it, and the tests upstream added in the bump are unported. At filing the
ledger holds 924 pair rows and 185 test rows, and 1,225 tests upstream added
are missing from trails.

## Design

Every story here is generated, not hand-written, by
`packages/parity/lib/bump-dry-run/generate-stories.ts` in trails, after a full
`pnpm parity:test -- --missing` at `v8.1.4.1`:

```sh
pnpm parity:bump:stories --source rails --from v8.0.5.2 --to v8.1.4.1 \
  --from-tests <rails-tests.json extracted at v8.0.5.2> \
  --to-tests <rails-tests.json at v8.1.4.1, the Rails packages only> \
  --rfc <this rfc> --out <its stories directory> \
  --config vendor/rails/bump-ledger/rails.stories.json
```

Each story lists, per Ruby file it owns, the `git diff --no-index` between the
two vendored versions, the TS file, its ledger rows, and the added, removed and
changed upstream tests of its test files. Its acceptance criteria end in a
`body-pins.ts --pin` per Ruby file, no ledger row left in its files, and every
added test ported or recorded as not ported with its reason. Each ledger row
carries the id of the story that owns it.

A package over 15 Ruby files is split along the subsystems in
`rails.stories.json`, never below one file: activerecord into twelve stories
(its three adapters, the connection pool, associations, queries,
calculations, persistence, attributes, schema, shared adapter code and the
rest), activesupport into five, actiondispatch and trailties into four,
actionview into three.

### The LOC ceiling

`max-est-loc` is 3,000. A story's estimate is 15 lines per ledger row and 25
per test, and the largest is 2615. Splitting further would put one package's
ledger edits and gates through many PRs that each re-run the same checks, so
the PR LOC ceiling is waived for these stories, as RFC 0256 did for 8.0.5.2.

## Non-goals

- **Dependent gem bumps:** owned by RFC 0276
  (`size-and-sequence-the-8-1-dependent-source-bumps`).
- **Hand-editing the stories:** rerun the generator against the current ledger.

## Alternatives considered

- **One story per Ruby file:** hundreds of small PRs, each re-running the same
  package gates.
- **Parallel stories with no package chain:** the generator emits one linear
  package queue, which keeps one package's ledger edits merging at a time. The
  order is a convention, not the gemspec dependency graph.

## Rollout

Each phase is one package and depends on every story of the phase before it;
stories inside a phase run in parallel.

1. arel: `rails-8-1-4-1-arel`
2. activemodel: `rails-8-1-4-1-activemodel`
3. activesupport: `rails-8-1-4-1-activesupport-cache`, `rails-8-1-4-1-activesupport-core-ext`, `rails-8-1-4-1-activesupport-notifications-and-execution`, `rails-8-1-4-1-activesupport-other`, `rails-8-1-4-1-activesupport-time-and-numbers`
4. activerecord: `rails-8-1-4-1-activerecord-associations`, `rails-8-1-4-1-activerecord-calculations-and-results`, `rails-8-1-4-1-activerecord-connection-adapters`, `rails-8-1-4-1-activerecord-connection-pool`, `rails-8-1-4-1-activerecord-core-and-attributes`, `rails-8-1-4-1-activerecord-migrations-and-schema`, `rails-8-1-4-1-activerecord-mysql`, `rails-8-1-4-1-activerecord-other`, `rails-8-1-4-1-activerecord-persistence-and-transactions`, `rails-8-1-4-1-activerecord-postgresql`, `rails-8-1-4-1-activerecord-relation-and-query`, `rails-8-1-4-1-activerecord-sqlite3`
5. activerecord-test-support: `rails-8-1-4-1-activerecord-test-support`
6. actioncontroller: `rails-8-1-4-1-actioncontroller`
7. actiondispatch: `rails-8-1-4-1-actiondispatch-http`, `rails-8-1-4-1-actiondispatch-journey`, `rails-8-1-4-1-actiondispatch-middleware`, `rails-8-1-4-1-actiondispatch-other`
8. actionview: `rails-8-1-4-1-actionview-form-helpers`, `rails-8-1-4-1-actionview-helpers`, `rails-8-1-4-1-actionview-other`
9. actioncable: `rails-8-1-4-1-actioncable`
10. activejob: `rails-8-1-4-1-activejob`
11. actionmailer: `rails-8-1-4-1-actionmailer`
12. activestorage: `rails-8-1-4-1-activestorage`
13. actionmailbox: `rails-8-1-4-1-actionmailbox`
14. actiontext: `rails-8-1-4-1-actiontext`
15. trailties: `rails-8-1-4-1-trailties-application`, `rails-8-1-4-1-trailties-commands`, `rails-8-1-4-1-trailties-generators`, `rails-8-1-4-1-trailties-other`

## Verification

- `vendor/rails/bump-ledger/rails.json` and `rails.tests.json` hold zero rows.
- The body-pin gate passes with no ledger skips.
- Every upstream test added in the bump is ported or recorded as not ported
  with its reason.

## Open questions

None.

## Changelog

- 2026-12-11: initial RFC, 38 generated stories.
