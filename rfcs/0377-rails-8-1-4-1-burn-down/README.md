---
rfc: "0377-rails-8-1-4-1-burn-down"
title: "Rails 8.1.4.1 burn-down: re-verify every drifted body and port every upstream test change"
status: closed
created: 2026-12-11
updated: 2026-12-18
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
priority: 2
---

# RFC 0377 — Rails 8.1.4.1 burn-down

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
ledger holds 923 pair rows and 185 test rows, and 1,225 tests upstream added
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

### Entries with no TS file

Ten entries read "(no TS file)" or "(no TS test file)". None is a missing port
to write by default:

- **Files Rails 8.1 deleted** (`explain_subscriber.rb`,
  `core_ext/range/each.rb`, `azure_storage_service.rb` and its two test files,
  `test_unit/plugin/plugin_generator.rb`), and the bodies of
  `load_interlock_aware_monitor.rb`, which 8.1 reduces to a deprecated constant
  for `Monitor`. Check that trails keeps no copy of the body, then clear the row.
- **Trilogy test files** (`dbconsole_test.rb`, `trilogy_rake_test.rb`): out of
  scope by trails' `CLAUDE.md`, "Trilogy is out of scope". Record as not ported.
- **`integration/queuing_test.rb`**: runs against external queue adapters and
  already has an unported-files row in `packages/activejob/parity.config.ts`.

### Stories whose blocker is outside this RFC

A listed test that needs a newer gem than trails vendors waits on that gem's
bump story in RFC 0276. Add the edge with `tasks set-deps` when the story meets
it, rather than holding the whole package back from the start.

### Parallel stories and the shared ledger

Parallel stories edit the same `rails.json` and `rails.tests.json`, but each
removes only the rows carrying its own story id, one row per line. When a
sibling merges first, rebase and keep both sides' deletions, or take main's copy
and rerun the story's `body-pins.ts --pin` commands, which remove its rows
again. The bump-ledger gate reds if a resolution brings a cleared row back.

### The LOC ceiling

`max-est-loc` is 3,000. A story's estimate is 15 lines per ledger row and 25
per test, and the largest is 2615. Splitting further would put one package's
ledger edits and gates through many PRs that each re-run the same checks, so
the PR LOC ceiling is waived for these stories, as RFC 0256 did for 8.0.5.2.

Estimates are rough and the largest sit close to the ceiling. A story that
passes 3,000 lines is split, not stretched: its PR ships whole Ruby files, and
the files left over become a new story here, cut along a subsystem prefix in
`rails.stories.json`, with their ledger rows moved to the new story id.

## Non-goals

- **Dependent gem bumps:** owned by RFC 0276
  (`size-and-sequence-the-8-1-dependent-source-bumps`).
- **Hand-editing the stories:** rerun the generator against the current ledger.

## Alternatives considered

- **One story per Ruby file:** hundreds of small PRs, each re-running the same
  package gates.
- **One linear package queue:** the generator emits each package's stories
  depending on the whole package before it, and this RFC started that way. It
  was a convention, not the gemspec dependency graph, and it put every parallel
  story in one package, where they all edit that package's `body-pins.json`
  and conflict. Dropped on 2026-12-16; see Rollout.

## Rollout

Before arel started, trails#11372 had to merge: it writes these story ids onto the
ledger rows and clears the rows this list already omits. The graph records it:
`rails-8-1-4-1-arel` depends on RFC 0276's
`generate-the-rails-8-1-burn-down-stories`, which is done when that PR merges,
and arel went before every other package. The RFC 0276 story also owns promoting these 38
from `draft` to `ready` (`tasks status-set <id> ready`).

The bump's close-out story, `close-out-the-rails-v8-1-4-1-bump`, lives in RFC
0332 (`0332-parity`) and already waits on this whole RFC through its `deps-rfc`.

Arel, activemodel and activesupport went first, in that order. The remaining
packages have no order between them: any ready story can be picked up. An open
story carries a `deps` edge only where it needs code another adds; finished
stories may still show their old package-chain edges.

Spread parallel work across packages. Every story in a package edits that
package's `parity/body-pins.json`, so run at most two stories of one package at
a time. "Package" here is the trails directory under `packages/`, not the name
in the story id: `actioncontroller` and `actiondispatch` stories share
`packages/actionpack`, and `activerecord-test-support` shares
`packages/activerecord`. A story's `packages:` names the directory; where it is
empty, go by the files the story touches. This is guidance for whoever
schedules the work, not a `deps` edge.

A rerun of the generator writes the linear package queue again. Before
promoting the stories, remove only the previous package's ids with
`tasks set-deps <id> --remove a,b`, and keep any edge that comes from
`fileDeps` in `rails.stories.json`.

## Verification

- `vendor/rails/bump-ledger/rails.json` goes from 923 rows to 0, and
  `rails.tests.json` from 185 to 0.
- The body-pin gate passes with no ledger skips.
- Each of the 1,225 missing upstream tests is ported or recorded as not ported
  with its reason.

## Open questions

None.

## Changelog

- 2026-12-11: initial RFC, 38 generated stories.
- 2026-12-16: dropped the package-to-package `deps` chain; Rollout now spreads
  parallel stories across packages.
