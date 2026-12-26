---
rfc: "0423-parity-one-stack"
title: "Parity: one stack, verdicts you can trust"
status: active
created: 2026-12-24
updated: 2026-12-24
owner: "@deanmarano"
packages:
  - parity
  - scripts
  - website
  - activerecord
  - activesupport
max-est-loc: 3300 # only for deleting the second engine, see § One stack
clusters:
  - trust
  - stats
  - stack
  - config
  - signals
  - "default-on"
  - "runner"
related-rfcs:
  - "0025-fidelity-verification-tooling"
  - "0097-parity-output-sharding"
  - "0127-fidelity-tooling-signals-and-hygiene"
  - "0156-parity-beyond-name-presence"
  - "0280-package-owned-parity-config"
  - "0285-parity-rearchitecture"
  - "0332-parity"
  - "0392-parity-perf-cache-and-scope"
  - "0394-rails-app-migration-parity"
priority: 4
---

# RFC 0423 — Parity: one stack, verdicts you can trust

## Summary

This is the one active RFC for the parity tooling in `packages/parity`. It replaces five drafts
(0097, 0127, 0156, 0280 and 0285) and the postponed 0025.

It improves the tooling that exists. The second engine that RFC 0285 started is dropped. The work,
in order of importance:

1. **Trust.** A scoped run and a full run give the same verdict, and a gate cannot pass on stale or missing input.
2. **Stats.** The stats database reads a data file instead of scraping CI log text. Until it does, the CI job it reads does not change.
3. **Stack.** One list of gates, `parity comparison`, runs locally and in both CI jobs.
4. **Config.** Which gates cover a package is set in that package's `parity.config.ts`, not in lists inside the gates.
5. **Signals.** New measurements of fidelity: visibility, error messages, arity, dead overrides, receipts that say nothing true, and bodies the call gates cannot see.

Every story that was open in the six RFCs has been moved or closed; [disposition.md](disposition.md) says where each went.

## Motivation

- **The plan was spread over six RFCs that disagreed.** They held 258 open stories, 139 of them in 0127 alone. 0285 would have rebuilt every gate that 0127 and 0280 would change in place.
- **The rebuild costs more than what is left of its benefit.** Its 14 gate stories were estimated at 8,250 lines, and its cutover at 1,800 more. Two of the things it promised have since shipped without it: one command for all gates (`packages/parity/lib/comparison.ts`, trails#11772), and one process with one manifest load for the gates that run after the compare (RFC 0392). The 2,322 lines of engine that landed are used by no gate.
- **The gate list exists three times**: in `comparison.ts`, in the steps of `ci.yml`, and in `scripts/ci/scoped-comparison.sh`. A test keeps them equal by hand-written exception lists.
- **A local verdict could not be relied on.** Five stories reported a scoped run that was red on a green tree. None of the five reproduces on 2026-12-24 (trails 2198674e0d), but no check would show it if one came back, and other stories report gates that pass on stale or partial input.
- **The stats database depends on log text**, which makes the obvious CI cleanup dangerous. The next section has the measurement.

## Design

### The stats database must not break

The database that trailmap's pages read is filled every hour by trailmap's `StatsSyncJob`. It downloads
the log of one CI job and parses the printed text. It holds over 7,000 commits of history, and a commit
that was synced wrongly is not always retried.

**What a careless change does.** On 2026-12-24 a real log of the full job (commit 6bb8ddf28b) was run
through the live parsers, read-only. Then the same log was given one `parity comparison` step in place
of its gate steps:

| what the parsers found        | today's steps | one `parity comparison` step |
| ----------------------------- | ------------: | ---------------------------: |
| compare steps recognised      |             4 |                            0 |
| packages, public API          |           109 |                          109 |
| packages, tests               |           108 |                          108 |
| packages, private API         |           109 |                         none |
| call totals                   | 23155 / 23183 |                         none |
| call argument totals          | 30271 / 30387 |                         none |
| step logs kept for re-parsing |             4 |                         none |

Nothing fails when that happens. The three missing series would stop, and the other two would go on
looking healthy.

**What is frozen.** Until the stories below say otherwise, no story in this RFC changes any of these:

- the job name `Rails API/Test Comparison`, matched exactly;
- the commands of its compare steps, which the sync recognises by text such as `api-compare/compare.ts`, `--privates`, `--calls` and `test-compare/compare.ts`, or `bg-gates.mjs wait … test-compare`;
- the one-step-per-compare layout, since a step's log ends where the next step's begins;
- the printed summary lines of `compare.ts`, the `Calls (advisory)` and `Call args (advisory)` lines, and the summary lines of the test comparison;
- the artifact name `parity-outputs-<sha>` and the path `packages/parity/lib/output/package-summary.json` in it, which the website build reads too;
- the existing fields of `package-summary.json`. New ones may be added.

**The order in which it thaws.**

1. `stats-sync-parsers-in-their-own-modules` (trailmap): the parsers move out of the sync into files of their own, unchanged.
2. `stats-feed-pinned-to-the-parsers-trailmap-runs`: trails' tests check the CI steps against those parsers. Today they check a copy that nothing runs.
3. `parity-stats-v1-artifact-with-coverage`: the full job also writes its numbers to `parity-stats.v1.json`. No existing step changes.
4. `stats-sync-reads-parity-stats-artifact` (trailmap): the sync reads that file, and no longer expects step logs for the commits it read that way. `sync-stats-compare-parse-hygiene` (trailmap) makes a log with no recognised step a loud warning.
5. `stats-artifact-soak-before-the-ci-job-changes`: seven days and at least 50 commits on the live database, with the file and the log giving the same rows. It is created `blocked`, and the operator releases it when the window has passed.
6. `full-ci-job-runs-parity-comparison`: only now does the full job change.

**What `parity-stats.v1.json` holds.** This is the stats design of RFC 0285, which stays as it was. The file
says what a run covered as well as what it measured:

```json
{
  "version": 1,
  "sha": "…",
  "coverage": {
    "scope": "full",
    "packages": ["activerecord", "arel"],
    "excluded": [{ "package": "website", "reason": "not-enrolled" }],
    "gates": {
      "parity:api": {
        "packages": ["activerecord", "arel"],
        "enrollment": "compareApi",
        "enrollmentHash": "…"
      },
      "parity:api:privates": {
        "packages": ["activerecord", "arel"],
        "enrollment": "compareApi",
        "enrollmentHash": "…"
      },
      "parity:api:calls": {
        "packages": ["activerecord", "arel"],
        "enrollment": "compareApi",
        "enrollmentHash": "…"
      },
      "parity:api:calls:args": {
        "packages": ["activerecord", "arel"],
        "enrollment": "compareApi",
        "enrollmentHash": "…"
      },
      "parity:test": {
        "packages": ["activerecord", "arel"],
        "enrollment": "compareTests",
        "enrollmentHash": "…"
      }
    }
  },
  "gates": {
    "parity:api": {
      "packages": {
        "arel": { "matched": 0, "total": 0, "percent": 100, "misplaced": 0, "missing": 0 }
      }
    },
    "parity:api:privates": {
      "packages": {
        "arel": { "matched": 0, "total": 0, "percent": 100, "misplaced": 0, "missing": 0 }
      }
    },
    "parity:api:calls": {
      "total": { "matched": 0, "total": 0, "percent": 100, "mismatched": 0 }
    },
    "parity:api:calls:args": {
      "total": { "matched": 0, "total": 0, "percent": 100, "mismatched": 0 }
    },
    "parity:test": {
      "packages": {
        "arel": {
          "matched": 0,
          "total": 0,
          "percent": 100,
          "skipped": 0,
          "filesMapped": 0,
          "filesTotal": 0,
          "misplaced": 0,
          "assertionCountMismatch": 0,
          "assertionKindMismatch": 0
        }
      }
    }
  }
}
```

The authority for the shape is `packages/parity/lib/parity-stats.v1.schema.json` in trails, which
`packages/parity/lib/parity-stats.ts` writes to. Where this example and the schema differ, the schema is
right. Both lists of gates are closed, and each may also hold `parity:api:pins:ledger`.

- `scope` is `full`, `scoped` or `changed`. The scoped CI job writes the file too, as `scoped`, under another artifact name.
- `packages` and `excluded` together are every package in the workspace. The reason for an exclusion is `not-enrolled`, `out-of-scope`, `ts-only` or `exempt`.
- Each gate lists the packages it ran on, and the set that enrolled them with a hash of that set.

The sync stores it by these rules:

- Each row of the five compare tables gains `scope` and `coverage_hash`. Rows from historic logs become `scope = 'full'` with `coverage_hash = NULL`, which means the population is not known. Nobody backfills the hash.
- A total, or an `all` row, is written only from a `full` run. A `scoped` or `changed` file writes rows for the packages it covered, under its own scope, and changes no `full` row.
- Two runs are compared only when their hashes are equal. A change of hash is reported as a change of coverage, not as progress or loss.
- A commit whose full job did not run gets a coverage row with `scope = 'not-run'` and the reason.
- Every page and chart reads `full` rows only. If the new columns or the wider unique index break a reader, they move to a side table keyed by row id.

**Rules that stay after that.**

- The log parsers are never deleted. History is re-parsed from stored logs.
- Once the sync reads the file, a commit that should have it and does not is reported as an error. It never falls back to its log without a word.
- Every step can be undone by reverting one PR.
- The live database is opened read-only by everyone but the sync. A migration is tried on a copy first.
- A new signal reaches the database as a new key under `marks` in `package-summary.json`. Trailmap stores any key there, so no table or parser changes.

**What may change now.** The scoped CI job has a different name and the sync never reads it. New gates
that follow the last rule are safe too, once step 2 has landed.

### Trust

`parity-scoped-verdicts-equal-full-verdicts` compares the two kinds of run for every unit and keeps
doing so on a schedule. The other stories fix the known ways in which a gate gives a wrong verdict:
partial or stale manifests, a check that is skipped, a mark that can be raised by hand, and a write
mode that disagrees with its check mode.

### One stack

The scoped CI job moves to `parity comparison --package` first, and `scoped-comparison.sh` is deleted.
The full job follows after the soak. Gates keep their own modules and their own output. There is no
new framework for them to be ported to.

The engine and the `parity-next` bin are deleted. That is about 3,200 lines in one PR, nearly all deletions, and it is the only reason for this RFC's `max-est-loc`. Every other story keeps to the usual ceiling. The parts still in use are moved out first: the CI
step reader that `comparison.test.ts` imports and, if it fits, the verdict differ. RFC 0394 named the
engine's fact index as a source of facts, and the PR that adds this RFC makes it name the api-compare
manifests instead.

`parity-gates-share-one-typescript-program` takes the engine's one remaining idea, a single extraction,
and measures it before building it.

### Config

`parity-gate-package-lists-read-package-config` replaces the package lists still written inside gate
modules. No gate covers more or fewer packages after it than before.

### Signals

| signal                                                       | story                                                                                                             |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| private in Rails, public in trails                           | `add-visibility-parity-gate`                                                                                      |
| error class and message at the raise site                    | `add-error-message-parity-signal`                                                                                 |
| argument counts, measured today and not gated                | `promote-arity-mismatches-to-ratchet`                                                                             |
| two spellings of one predicate, one of them dead             | `detect-dual-spelling-dead-overrides`                                                                             |
| a method under the Rails name that nothing calls             | `detect-dead-rails-name-duplicate-shims`                                                                          |
| an adapter override that is never attached to its class      | `detect-ported-adapter-overrides-never-wired-to-the-class`                                                        |
| a receipt with a wrong shape, or a story that does not exist | `receipt-gates-require-permanent-bare-or-convergeable-story`, `convergeable-receipt-story-ids-are-never-resolved` |
| calls in namespace members, and dropped predicate guards     | `namespace-member-bodies-invisible-to-call-gates`, `call-gate-misses-dropped-predicate-guard`                     |

Every story starts from a count taken on `main` when it is worked, not from the number in its body.

- **New gates:** the first six rows. Each is one entry in the `GATES` table with a mark that only shrinks and is never reseeded, or a hard zero. Each waits for `stats-feed-pinned-to-the-parsers-trailmap-runs`.
- **Changes to checks that exist:** the last two rows. The receipt stories make existing checks stricter, at a hard zero. The call-gate stories make the call gates see more, and use the baseline those gates have. They add no gate, CI step or mark, so they do not wait. The call totals that trailmap stores step up when the call-gate stories land, and their PRs give both totals.

A signal whose sample is mostly false reports stays a report and does not become a gate.

## Non-goals

- A second engine, or porting gates to a new framework.
- App migration parity, which is RFC 0394 and the 0263 draft it builds on.
- Converging the ports that a signal finds wanting. Those stories go to each package's backlog.
- Changing any percentage that the README, the website or trailmap shows.
- The other tooling stories of the old RFCs. They wait in the parity backlog, 0332, and are spawned by hand.

## Alternatives considered

- **Finish 0285.** One extraction and one runner would be tidier. Its open stories come to about 16,100 lines, and the first 10,000 rebuild gates that already work, while two complete stacks have to agree. This RFC is about 8,400 lines without the deletion, and each story improves something by itself. The operator dropped it on 2026-12-24.
- **Keep the drafts and order them.** They would still disagree about where a gate is changed, and nobody could tell which of 258 stories comes next.
- **Move the CI job first and fix trailmap's parsers after.** Three series would stop until the fix landed, and it is not certain that those commits would all be read again.
- **Teach the parsers the new log layout.** It is quicker, and it leaves the database depending on printed text.

## Rollout

- **First, at the same time:** `parity-scoped-verdicts-equal-full-verdicts`, `stats-sync-parsers-in-their-own-modules`, the config story, and the trust stories, which do not depend on each other.
- **Then:** the pinned parsers. After them the scoped CI job, the stats file and its reader, the signals, and deleting the engine.
- **After the soak:** the full CI job.

The work is 37 stories, about 11,800 lines by their estimates, 3,300 of them the engine's deletion. Four are trailmap PRs: `stats-sync-parsers-in-their-own-modules`, `stats-sync-reads-parity-stats-artifact`, `sync-stats-compare-parse-hygiene` and `parity-stats-api-misplaced-new-format`. If the work has to stop early, the RFC is still worth having after the trust stories and the first three stats steps: verdicts are checked, and the stats feed cannot be broken unnoticed.

This RFC added eight stories (tasks#468). The moves and closures in [disposition.md](disposition.md)
followed on 2026-12-24, and the old RFCs were retired in tasks#470.

## Verification

- `packages/parity/lib/comparison.ts` holds the only list of gates: `scoped-comparison.sh` is gone, and no CI step names a gate that the command runs.
- The scoped and full runs agree for every unit, with an empty list of known disagreements.
- For every `main` commit after the reader ships whose full job succeeded, all five compare tables have rows, and no commit was read from its log.
- `git grep -nE 'lib/engine|parity-next'` over `packages`, `scripts` and `.github` finds nothing.
- The full job's median on `main` is not above 484 seconds, its median over eight runs before this RFC.
- 0097, 0127, 0156, 0280 and 0285 are `superseded`, 0025 is `closed`, and none has an open story.

## Open questions

None open. Two were decided on the way:

1. **Does the second engine go on?** No (operator, 2026-12-24).
2. **Do new signals wait for the CI change?** No. They need only the first two stats steps, since they reach the database through `marks`.

## Changelog

- 2026-12-24: written, from RFCs 0025, 0097, 0127, 0156, 0280 and 0285.
- 2026-12-24: the open stories of those six were moved or closed, and the six were retired.
