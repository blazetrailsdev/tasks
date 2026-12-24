---
rfc: "0285-parity-rearchitecture"
title: "@blazetrails/parity re-architecture: one fact index, declarative gates, one CLI"
status: superseded
superseded-by: "0423-parity-one-stack"
created: 2026-12-08
updated: 2026-12-24
owner: "@deanmarano"
packages:
  - "parity"
  - "scripts"
  - "website"
clusters:
  - contract
  - measure
  - index
  - harness
  - runner
  - gates
  - stats
  - cutover
related-rfcs:
  - "0092"
  - "0097"
  - "0127"
  - "0222"
  - "0272"
  - "0280"
priority: 4
---

# RFC 0285 — @blazetrails/parity re-architecture: one fact index, declarative gates, one CLI

> **Superseded by [RFC 0423](../0423-parity-one-stack/README.md) on 2026-12-24:** the operator dropped the second engine on 2026-12-24. The gates stay where they are and are improved in place. The stats stories moved there.

## Summary

`packages/parity` is rebuilt around one extraction into a typed fact index.
Every gate becomes a pure function `(index, config, scope) → findings`, a
single runner supplies the ratchet behaviour (tighten, report, list, no
reseed), and one CLI (`parity check`, `report`, `tighten`, `explain`) replaces
the per-gate script fan-out.

The new engine is built **beside** the existing scripts. The existing
`parity:*` scripts, entry points, CI steps and printed output stay untouched
and authoritative until a per-gate cutover the operator signs off. The stats
database, the stats sync job and trailmap are a frozen contract for the whole
RFC: contract tests land first, a versioned stats artifact lands before any
log text or step command changes, and every stats row records which packages
and gates its run covered.

No code is implemented by this RFC's own PR. It files the plan and the
stories.

## Motivation

All figures below were measured on trails `main` at `da6aca5740` on
2026-12-08.

### Size and shape

- The package is 144,850 lines of TS/JS: 76,987 in `lib`, 59,547 in `test`,
  8,211 in `eslint`, 105 in `bin`.
- The root `package.json` has 79 `parity:*` scripts (83 that call the `parity`
  bin, counting `stats:sync` and three `vendor:*`). `lib/commands.ts` maps 82
  command names to modules; 9 of them are `:tighten` variants, 5 `:report`,
  2 `:ci` and 2 `:reseed` (`packages/parity/lib/commands.ts:19-169`).
- `lib/api-compare/` holds 89 `.ts` modules. `extract-ts-api.ts` is 10,246
  lines and `compare.ts` is 7,948.

### Gates talk through JSON on disk

- `lib/api-compare/output/ts-api.json` is 114.6 MB and `rails-api.json` is
  47.1 MB. `extract-ts-api.ts:494` writes the TS manifest pretty-printed.
- 36 non-test modules under `lib` name one of the two files, and 4 ESLint
  modules and `scripts/rails-find` read them too. About 28 of the `lib`
  modules parse a manifest themselves (`lint-call-args.ts:310`,
  `receipt-audit.ts:239-240`, `class-paths.ts:559-560`, `drift.ts:219-220`,
  `lint-extra-surface-ratchet.ts:101-102`, `extra-surface.ts:3561-3562`,
  `compare.ts:4811-4812`, and so on).
- One `JSON.parse` of `ts-api.json` costs 755 ms after a 338 ms read and
  leaves the process at 416 MB RSS; `rails-api.json` costs 728 ms. A gate
  stack that runs twenty gates as twenty processes pays that twenty times.

### Several gates build their own TypeScript program

Besides the extractor (`extract-ts-api.ts:776`), four modules call
`ts.createProgram`: `lint-calls.ts:84`, `lint-deps.ts:310`,
`ruby-compat-native.ts:85` and `ruby-compat-native-forms.ts:67`. Eleven
modules parse source files ad hoc with `createSourceFile`, and 17 non-test
modules import a TypeScript compiler API in total.

### The scoped path is a shell script

`parity:changed` (`packages/parity/lib/changed.ts:68`) shells
`scripts/ci/scoped-comparison.sh` once per changed package. That script:

- runs `pnpm --silent vendor:fetch` four times (`scoped-comparison.sh:16`,
  `:36`, `:37`, `:40`);
- computes the mixin closure with `grep`, `sed` and `jq`
  (`scoped-comparison.sh:22-35`);
- hands 27 gate specs to `bg-gates.mjs`, nearly all of them their own
  `pnpm exec tsx` process and some of them three (`scoped-comparison.sh:54-85`).

`lib/api-compare/orchestrate.ts:12-16` records why that is slow (a ~1.7 s
tsx/Node cold start per process, paid seven times before the fix) and fixed
it for unscoped `parity:api` only. Two filed stories show the scoped and
unscoped paths disagreeing because they share on-disk manifests:
`parity-changed-full-unscoped-reads-scoped-rails-manifest` (done) and
`parity-changed-scoped-run-disagrees-with-ci-and-unscoped-gates` (draft).

### Three cache layers and a freshness guard

- an mtime-keyed per-package TS cache, `output/ts-api-cache/<pkg>.json`
  (`extract-ts-api.ts:146-158`, `:201-220`);
- a content-keyed shared cache (`lib/shared-cache.ts`, `CACHE_VERSION = 3` at
  `:21`);
- the Ruby extractor's mtime gate (`extract-ruby-api.rb:80-85`, `:140-144`);
- `build-freshness.ts` (390 lines), which aborts a run against a stale
  `dist`.

`API_COMPARE_FORCE=1` exists because the three layers can disagree
(`orchestrate.ts:30-40`).

### What the gate stack costs today

Measured by `packages/parity/lib/engine/bench/bench.ts` on trails `main` at
`702541983c` on 2026-12-09 (Node 26.13.0, 24-core Xeon E5-2690 v3, 60 GB),
and committed per gate as `packages/parity/lib/engine/bench/baseline.json`.
Each gate ran alone, in spec order, under `/usr/bin/time`; a figure is the
median of three runs. Wall time is the sum over the stack's gates, so it is
the serial cost and not a CI job's elapsed time; peak RSS is the largest
single process in any gate.

| Run                                | Gates | Wall, cold | Wall, warm | Peak RSS, cold       | Peak RSS, warm           |
| ---------------------------------- | ----- | ---------- | ---------- | -------------------- | ------------------------ |
| Full (`ci.yml` `rails-comparison`) | 51    | 818.0 s    | 668.6 s    | 12,066 MB (`ts-api`) | 2,573 MB (`test-names`)  |
| Scoped, `activerecord`             | 28    | 119.8 s    | 114.6 s    | 939 MB (`ts-api`)    | 518 MB (`rails-private`) |
| Scoped, `thor`                     | 28    | 49.3 s     | 46.3 s     | 579 MB (`ts-api`)    | 311 MB (`class-paths`)   |

- Cold removes both `output/` directories and sets `API_COMPARE_FORCE=1`;
  warm is the next run on the tree the cold run left.
- The largest full-run gates, cold: the class-path table gate 252 s,
  `rails-private` 69 s, `ruby-tests` 68 s, `ts-api` 64 s (4.3 s warm),
  `test-compare` 47 s.
- `ruby-compat` cannot be measured scoped: `scoped-comparison.sh ruby-compat`
  exits with "has no vendored lib path, so it is not enrolled in the compare
  tooling and cannot be compared alone".
- Scoped to `activerecord`, `extra-ratchet`, `body-pins` and `call-args` exit 1
  on a clean `main`; the full run's same gates exit 0.
- The host was shared. The 1-minute load average at the start of a run ranged
  from 5.0 to 28.7 for the full runs (two of the three cold and warm pairs
  started at 8.3 or below), 9.4 to 22.0 for `activerecord` and 19.5 to 21.7
  for `thor`. These figures are a reference from the shared agent host; the
  baselines the cutover criteria compare against are measured on the rig.

### The stats feed is scraped from log text

`lib/sync-stats/` reads CI job logs. This is the contract the re-architecture
must not break:

- `classify-compare-step.ts:14-34` identifies a step by literal command text
  in `##[group]Run <command>`: `api-compare/compare.ts`, `--privates`,
  `--calls` / `--wide-calls`, `test-compare/compare.ts`, two pre-RFC-0092
  entry points, and `bg-gates.mjs wait … test-compare`.
- `sync.ts:2029-2087` (`parseApiCompareFromLogs`),
  `parse-test-compare.ts:18`, `parse-call-summaries.ts:29,33` and
  `parse-bump-history.ts:30` regex the printed summaries. The lines they read
  are printed at `api-compare/compare.ts:7740`, `:7928`, `:7934`,
  `test-compare/compare.ts:1813` and `api-compare/bump-ledger.ts:513`.
- The sync re-parses historic logs (`--reparse-logs`, and the comment at
  `classify-compare-step.ts:10-12`), so an old format must parse forever.
- `syncBumpHistory` (`sync.ts:2510`) reads
  `vendor/*/bump-ledger/reports/*.json` from `main`.
- Trailmap's package pages read `lib/package-summary.ts` output (RFC 0222):
  `packages/parity/lib/output/package-summary.json`, uploaded by the full
  comparison job as `parity-outputs-<sha>` (`.github/workflows/ci.yml:2917-2935`)
  and read by `packages/website/src/lib/parity.ts:26` through
  `pages.yml:35-53`.

### Coverage: which packages a number covers is not recorded

A gate runs on a subset of packages in each of these places:

| Where                                                                                                                                                                                   | Subset                            | What the stats sync does today                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CI job `Rails API/Test Comparison (scoped)` (`ci.yml:2949-2985`), taken for a thor-only or actioncable-only diff                                                                        | one package                       | Ignores it: both queries match the exact name `Rails API/Test Comparison` (`sync.ts:2154`, `:2303`). The merge commit gets no row and no `parity-outputs` artifact. |
| Full job skipped (`docs_only`, `comparison_affected != 'true'`, `ci.yml:2473-2477`)                                                                                                     | nothing                           | No row. Indistinguishable in the DB from a commit the sync missed.                                                                                                  |
| `pnpm parity:changed` (`changed.ts:58-71`)                                                                                                                                              | changed packages                  | Never reaches the DB (the sync reads CI logs only). It leaves scoped manifests on disk (`changed.ts:53-57`), which a later local `parity:packages` reads.           |
| `--package` on 18 modules (`api-compare/scope.ts:9-21`), `--files`                                                                                                                      | one package                       | Local or scoped-CI only. `scope.ts:13-16` already refuses `--write` / `--tighten` with `--package`.                                                                 |
| Root enrollment lists (`parity.config.ts:42-48`: `protocolDefinition`, `protocolCall`, `rubyCompatCalls`, `namingShape`, `callArgsNaming`)                                              | listed packages                   | Not in the DB. `package-summary` reports `marks` as plain numbers (`package-summary.ts:107-114`), so a package outside a list reads `0`.                            |
| Hard-coded gate lists (`arm-throw-mark.ts:55`, `param-name-mark.ts:31`, `extra-surface-mark.ts:142-239`, `lint-inlined-from.ts:56`, `class-paths.ts:61`, `test-compare/compare.ts:101`) | listed packages                   | Same as above. RFC `0280-package-owned-parity-config` is moving these lists; this RFC reads whatever it lands.                                                      |
| Per-package steps inside the full job (`receipt-audit.ts --package activerecord` and `activemodel`, `ci.yml:2631-2632`; fixtures `--package activerecord`, `ci.yml:2568`)               | one or two packages               | Not parsed.                                                                                                                                                         |
| The `--calls` run's whole-repo totals                                                                                                                                                   | the packages that run compared    | One row under package `"all"` (`sync.ts:2423-2456`). The population behind the total is not recorded, so an enrollment change moves the series like progress does.  |
| `parseApiCompareFromLogs` (`sync.ts:2042`)                                                                                                                                              | packages whose name has no hyphen | **Records a partial set as the run's set.** See below.                                                                                                              |
| Whole-log parses: test stats (`sync.ts:2355`), ledger rows (`:2460`), the api fallback when no step was classified (`:2385-2387`)                                                       | any step printing the same shape  | Last matching line wins. Filed already as `sync-stats-compare-parse-hygiene` (RFC 0423, draft).                                                                     |

Findings:

- **No path today lets a scoped run overwrite a full-run row.** The job-name
  filter keeps scoped logs out, and `parity-outputs-<sha>` is uploaded only by
  the full job.
- **One path records a partial set as a full one.** The api regex captures the
  package as `(\w+)`, which cannot match a hyphen. `stats.db` on 2026-12-08
  holds 42 packages for the latest commit in `api_compare_stats` and has never
  held a hyphenated one, in that table or in `api_compare_privates_stats`;
  `test_compare_stats`, whose regex is `[\w-]+`, holds 60 for its latest
  commit, 20 of them hyphenated. Any total summed from the api tables leaves
  out `ruby-compat`, `rack-session`, `did-you-mean` and every other hyphenated
  package. Filed as `sync-stats-api-compare-regex-drops-hyphenated-packages`,
  with no dependencies, so it can land before anything else here.
- **Gaps and enrollment changes are unmarked.** A commit with no row, a
  package with no row and a package at `0` cannot be told apart, and no row
  says which enrollment set produced it.

## Design

### 1. One extraction, one fact index

One extraction pass produces a typed fact index. A fact is a row about one
source file:

| Fact kind  | Holds                                                                 |
| ---------- | --------------------------------------------------------------------- |
| `class`    | class and module declarations, parents, includes, Ruby path           |
| `member`   | methods, accessors, constants, visibility, parameters, predicate kind |
| `call`     | the call set of a member body                                         |
| `callArgs` | the argument stream of each call site                                 |
| `tag`      | every JSDoc tag at its `file:line`, with the declaration it documents |
| `arm`      | branches, guards and throw sites of a member body                     |
| `receipt`  | `PERMANENT` / `CONVERGEABLE <story-id>` tokens and what they receipt  |
| `test`     | test names, gates, assertion counts and kinds (the test-compare side) |

Both sides populate the same kinds: the TS side from **one** TypeScript
program per run, the Ruby side from the existing `.rb` extractors, which stay
subprocesses. The index exposes a query API (`index.members(file)`,
`index.callsOf(member)`, `index.tagsIn(pkg)`, `index.pair(rubyFile)`) and
gates read nothing else.

Rules:

- No gate builds a TypeScript program, parses a source file, or reads a
  manifest off disk. A gate that needs a fact the index lacks adds the fact
  kind to the extraction.
- A gate is `(index, config, scope) → Finding[]`, with no I/O and no
  `process.*`, so it is testable on a hand-built index.
- A `Finding` has a stable id (`gate`, `package`, `file`, `subject`, `kind`),
  which is what `parity explain`, the baselines and the equivalence harness
  key on.

### 2. Per-file, content-hash-keyed shards; one cache

The index is stored as one shard per source file, keyed by the content hash of
that file plus the hash of its resolved read-set and the extractor version.
That one key replaces the mtime TS cache, the shared content cache and the
Ruby mtime gate. `build-freshness.ts`'s question ("does `dist` match the
sources?") is answered by the read-set hash: a shard built against a different
sibling `.d.ts` has a different key.

**SQLite or sharded JSON.** A spike on 2026-12-08 re-stored today's
`ts-api.json` (75 packages; 525 shards at the coarse grain the manifest
offers, 47.8 MB without indentation against 114.6 MB as written) both ways,
on Node 26.13 with better-sqlite3 13.0.3:

| Operation                       | Sharded JSON | SQLite (one row per shard) |
| ------------------------------- | ------------ | -------------------------- |
| Write everything                | 67 ms        | 469 ms                     |
| Read and parse everything       | 477 ms       | 458 ms                     |
| Read and parse one package (AR) | 201 ms       | 93 ms                      |
| Rewrite 20 shards               | 28 ms        | 22 ms                      |

For comparison, the monolith today is 1,093 ms to read and parse.

**Recommendation: sharded JSON, content-addressed.** Full reads are equal
within noise, and both beat the monolith by 2×. SQLite's one clear win is the
partial read, and that gap closes at true per-file grain, where a scoped run
opens only the files in its closure. Against that, content-addressed files
need no lock when a dozen agent worktrees share one cache directory (a write
is a rename), they restore from `actions/cache` as-is, and they add no native
module to the tooling path.

The spike used the manifest's existing grain, not per-file shards, so the
recommendation is provisional. `parity-fact-index-shard-store-measured`
re-runs it at per-file grain on the real index and the choice flips to SQLite
only if a scoped single-package load of sharded JSON is more than 2× slower
than SQLite's, or a warm full load exceeds 1 s. Its numbers are written back
into this section.

### 3. Declarative gate definitions

A gate is declared, not scripted:

```ts
defineGate({
  id: "api:params",
  facts: ["member"],
  scope: "package",
  ratchet: { kind: "mark", file: "param-name-mark.json" },
  check: (index, config, scope) => findings,
});
```

`ratchet.kind` is one of three, which are the three contracts the repo has
today:

| Kind               | Today                                                                                   | Runner supplies                                     |
| ------------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `mark`             | only-shrink `packages/<pkg>/parity/*-mark.json` (`baseline-json.ts:123`, `:150`)        | compare, `tighten`, stale-mark detection            |
| `baseline-rows`    | `call-mismatches-exclude` and the other row registers, each row with a `reason`         | compare, stale-row detection, `list`, no bulk write |
| `merge-base-count` | per-file count against the merge-base (`send-count.ts:157`, `lint-naming-shape.ts:247`) | base resolution (`main-artifact.ts`), compare       |

A fourth kind, `none`, is a report or a hard-zero gate.

The runner implements tighten, report and list once and enforces "no reseed"
in one place: no gate definition can expose a bulk rewrite of a baseline, and
a scoped run cannot write a mark at all (today's `scope.ts:13-16` rule, moved
into the runner). This is what removes the `*:tighten`, `*:report` and `*:ci`
scripts.

### 4. In-process scoping

`parity check --changed` computes the changed files against the merge-base,
derives the affected packages and the mixin / `@inlinedFrom` closure **from
the index** (the `include` and `tag` facts), loads only those shards, and runs
every affected gate in one process. A shared package (`ruby-compat`,
`activesupport`, `changed.ts:21`) widens the scope to its callers through the
`call` facts, which is what `--full` approximates today.

A scoped run never writes a shard set that a later unscoped run could mistake
for complete: shards are per file and keyed by content, so there is no
"scoped manifest" on disk at all.

`scripts/ci/scoped-comparison.sh` is retired **only at cutover**.

### 5. CLI

```text
parity check [--changed | --package <pkg>]... [gate…]
parity report [gate…]
parity tighten [gate…]
parity explain <finding-id | name | test name>
```

- `check` runs gates and exits non-zero on a finding outside its ratchet.
- `report` prints the advisory tables the `:report` scripts print today.
- `tighten` narrows marks and deletes converged rows; it refuses a scope.
- `explain` prints a finding's Ruby and TS `file:line`, its facts, its ratchet
  state and its fix, and resolves a method or test name to its vendored Rails
  location, absorbing `pnpm rails:find` (`scripts/rails-find/core.ts:262`).
- Every command prints human text by default, `--json` for tools, and GitHub
  annotations (`::error file=…`) under `GITHUB_ACTIONS`.

During the build the new CLI is a **separate bin**, `parity-next`, so it and
the existing `parity` bin run on the same tree with no shared name. At cutover
`parity-next` becomes the `parity` bin's `check` / `report` / `tighten` /
`explain` subcommands, and the old `parity:*` script names retire through the
existing mechanism (`lib/legacy-script-names.ts`,
`lib/lint-legacy-script-names.ts`).

### Command disposition

Every command in `packages/parity/lib/commands.ts`, and the four root scripts
that bypass the bin, has one of three fates. `port` means a gate or action on
the new engine, with the story that does it; `wrap` means the runner calls the
existing module unchanged; `stay` means it is not a gate over the index and
this RFC does not touch it.

| Command (and its `:tighten` / `:report` / `:ci` / `:reseed` variants)                                                                                             | Fate | Story                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ----------------------------------------------------------------------- |
| `api`, `api:privates`                                                                                                                                             | port | `parity-engine-compare-gate`                                            |
| `api:calls`, `api:calls:unreviewed`                                                                                                                               | port | `parity-engine-calls-gate`                                              |
| `api:calls:args`                                                                                                                                                  | port | `parity-engine-call-args-gate`                                          |
| `api:extra`, `api:extra:gate`                                                                                                                                     | port | `parity-engine-extra-surface-gate`                                      |
| `api:params`, `api:blocks`, `api:predicates`                                                                                                                      | port | `parity-engine-mark-gates-params-blocks-predicates`                     |
| `api:arms:throws`, `api:parents`, `api:exports`, `api:returns`                                                                                                    | port | `parity-engine-mark-gates-arms-parents-exports-returns`                 |
| `api:reasons`, `api:detached`, `api:receipts`, `api:receipts:gate`, `api:inlined`, `api:naming-shape`                                                             | port | `parity-engine-tag-and-receipt-gates`                                   |
| `api:pins`, `api:pins:ledger`, `class-paths:check`                                                                                                                | port | `parity-engine-pins-ledger-and-class-paths`                             |
| `api:pins:pin`, `api:pins:all`, `class-paths`, `api:inlined:fix`, the privates and file-structure manifests                                                       | port | `parity-engine-generated-manifests-and-writers`                         |
| `api:calls:ruby-compat`, `api:deps`, `api:deps:lint`, `ruby-compat:native`, `ruby-compat:native-forms`                                                            | port | `parity-engine-own-program-gates`                                       |
| `api:sends`, `types:casts`, `import-cycles`                                                                                                                       | port | `parity-engine-merge-base-count-gates`                                  |
| `promises`, `lint:counts`                                                                                                                                         | wrap | `parity-engine-merge-base-count-gates`                                  |
| `test`, `test:assertions`, `test:closure`                                                                                                                         | port | `parity-engine-test-compare-gates`                                      |
| `api:calls:report`, `api:calls:args:report`, `api:calls:ruby-compat:report`, `api:arms:report`, `api:duck-types`, `api:key-reads`, `structural-duplicates:report` | port | `parity-engine-report-commands`                                         |
| `api:drift`, `api:moves`, `skips:stories`, `api:build`                                                                                                            | port | `parity-engine-drift-moves-and-skip-stories`                            |
| `changed`                                                                                                                                                         | port | `parity-check-changed-scopes-in-process`                                |
| `rails:find` (root script)                                                                                                                                        | port | `parity-explain-absorbs-rails-find`                                     |
| `packages`                                                                                                                                                        | stay | extended additively by `package-summary-schema-pin-and-coverage-states` |
| `api:ruby-extract`, `vendor:fetch`                                                                                                                                | wrap | called by the extraction                                                |
| `legacy-names`, `api:conventions`, `test:stubs`, `test:stubs:generate`, `test:names:tighten`                                                                      | stay | not gates over the index                                                |
| `app`, `bump:dry-run`, `bump:stories`, `pipeline:*`, `fixtures`, `fixtures:models`, `schema`, `schema:reseed`                                                     | stay | separate pipelines with their own inputs                                |
| `stats:sync`, `vendor:mirrors`, `vendor:recite`                                                                                                                   | stay | not gates                                                               |

A `stay` command keeps its root script and its module through cutover and
removal. `bump:dry-run` reads `ts-api.json` and `rails-api.json` from a
directory it builds itself (`packages/parity/lib/bump-dry-run/dry-run.ts:202-203`,
`:353-364`), so the removal story keeps the old extractor entry points it
calls, or ports that one reader; the story decides and says which.

### 6. Optional later: a warm index

A watch or daemon mode that keeps the program and index in memory and
re-extracts changed files. It is the last story and nothing depends on it.

### Side-by-side build, then cutover

This is an operator requirement and it constrains every story.

- **Nothing existing changes before cutover.** The `parity:*` scripts, the
  `parity` bin's commands, the module entry points CI calls by path
  (`pnpm exec tsx packages/parity/lib/api-compare/compare.ts` and the rest,
  `ci.yml:2550-2839`), the CI step commands, the printed summaries and the
  output files all stay as they are and stay authoritative. A new-engine
  story that edits one of them is out of scope for that story.
- **New code lives in its own tree**, `packages/parity/lib/engine/`, with its
  own bin and its own output directory. It may import pure helpers from the
  old tree; the old tree never imports from it.
- **Equivalence harness.** `parity-next verify` runs old and new on the same
  tree and diffs, per gate:
  - the finding set (normalised to the stable finding id),
  - mark and baseline verdicts (stale, over, converged),
  - the exit code,
  - every stats number: the values the contract tests extract from the old
    path's log text against the same values in the new path's
    `parity-stats.v1.json`, and the `package-summary` shape.
- **Advisory CI job.** `Parity equivalence (advisory)` runs the harness on
  every push to `main` and on PRs that touch `packages/parity/**`. It is
  `continue-on-error`, not a required check, and its name does not start with
  `Rails API/Test Comparison`, so the sync's job filter cannot pick it up. It
  uploads a **per-gate scoreboard**: gate, diff count, old and new wall time,
  old and new peak RSS, consecutive zero-diff `main` runs.
- **Cutover criteria, per gate.** A gate is eligible when all hold:
  1. 20 consecutive `main` runs of the advisory job with zero diff for that
     gate (findings, verdicts, exit code, stats numbers);
  2. the same zero diff on the scoped harness run for at least 3 distinct
     packages, one of them `ruby-compat` or `activesupport`;
  3. new wall time and peak RSS are both at or below the baseline recorded by
     `parity-baseline-wall-time-and-memory` for that gate, full and scoped;
  4. the stats migration has landed (`stats-sync-reads-parity-stats-artifact`)
     and the sync has run from the artifact for 7 days with no fallback to the
     log parsers on new commits;
  5. the operator signs off in writing on the cutover story.
- **Cutover is late and separate.** It comes after the stats migration, in its
  own stories. Removing old scripts, `scoped-comparison.sh` and legacy entry
  points happens only there.

### The frozen contract: stats DB, stats sync, trailmap

(a) **Contract tests first.** The first story in the migration,
`parity-stats-contract-fixtures-and-summary-shape`, commits real CI job logs
as fixtures (recent ones, and historic ones for each format the parsers still
carry: the `classes/modules` api format, the earliest `pkg: N% (a/b)` format,
`--wide-calls`, the pre-RFC-0092 entry-point names) and asserts every value
the sync extracts from each. It also snapshots the `package-summary` shape.
The equivalence harness compares these values, not only gate findings.

(b) **A versioned artifact before any text changes.** `parity-stats.v1.json`
is emitted by the **existing** full job as an added step and uploaded beside
`package-summary.json`. The sync migrates to read it, with the log parsers
kept as the fallback for every commit that has no artifact, which is all of
history. Only after that may any log text or step command change, and only at
cutover.

(c) **Legacy entry points stay working** until (b) has landed and cutover is
signed off.

(d) **`package-summary` stays a named, schema-pinned output**: same path, same
artifact name, a committed JSON Schema, additive changes only.

### Coverage is part of the contract

`parity-stats.v1.json` and the rows it feeds say what the run covered:

```json
{
  "version": 1,
  "sha": "…",
  "coverage": {
    "scope": "full",
    "packages": ["activerecord", "arel"],
    "excluded": [{ "package": "website", "reason": "not-enrolled" }],
    "gates": {
      "api:compare": { "packages": ["activerecord", "arel"] },
      "api:calls:args:naming": {
        "packages": ["arel"],
        "enrollment": "callArgsNaming",
        "enrollmentHash": "…"
      }
    }
  },
  "gates": { "api:compare": { "packages": { "arel": { "matched": 0, "total": 0 } } } }
}
```

- `scope` is `full`, `scoped` or `changed`.
- `packages` and `excluded` together are every package in the workspace, each
  excluded one with a reason (`not-enrolled`, `out-of-scope`, `ts-only`,
  `exempt`).
- Each gate lists the packages it ran on and the enrollment set that applied,
  with a hash of that set, so two runs are comparable only when the hashes
  match.
- The scoped CI job emits the artifact too, with `scope: "scoped"`.

The sync's rules:

- A repo-wide total is written only from a `scope: "full"` run. A `scoped` or
  `changed` artifact writes per-package rows tagged with its scope and never a
  total, an `"all"` row, or a row for a package it did not cover.
- Every stats row gains `scope` and `coverage_hash` columns. Rows parsed from
  historic logs are backfilled as `scope = 'full'`, `coverage_hash = NULL`
  ("unknown population").
- A trend compares only runs with the same `coverage_hash`; a change of hash
  is reported as a coverage change, not as progress or regression.
- A commit whose full job did not run gets an explicit `not-run` coverage row
  with the reason, so a gap is data.
- `package-summary` gains a per-package, per-gate state, `enrolled`,
  `not-enrolled` or `not-run`, added beside the existing numbers, so trailmap
  can show "not enrolled" or "not run" instead of `0`. The trailmap page
  change is a trailmap-repo story filed when that field ships.

`stats-contract-scoped-run-cannot-touch-full-series` pins this with tests: a
scoped job log and a scoped artifact, fed through the sync, change no
full-series row.

## Non-goals

- **Changing what any gate checks.** Same findings, same marks, same
  baselines. A gate whose new implementation disagrees with the old one is a
  harness diff to resolve, not an improvement to ship.
- **Changing register formats or locations.** Marks, baselines, pins and the
  bump ledger stay where RFC 0272 put them.
- **Rewriting the Ruby extractors.** They stay `.rb` subprocesses; their
  output is re-shaped into facts.
- **Per-package config.** RFC `0280-package-owned-parity-config` owns
  enrollment; the engine reads the loaded config either way.
- **Re-sharding the old output directory.** RFC `0097-parity-output-sharding`
  proposed sharding `output/` in place. The fact index replaces that half of
  it; its committed-register half is unaffected.
- **Porting the ESLint rules.** `packages/parity/eslint` rules that read a
  manifest (`rails-private-jsdoc`, `rails-file-structure-method-order`,
  `unbacked-internal-needs-receipt`) keep their generated manifests, which the
  new engine writes in the same format at the same paths.
- **A trailmap redesign.** Only the additive coverage state.

## Alternatives considered

- **Rewrite in place, gate by gate.** Rejected by the operator: a
  half-migrated gate stack has no reference to diff against, and the stats
  feed changes shape under the sync without a comparison.
- **Keep the manifests, add a shared in-memory loader.** Removes the repeated
  `JSON.parse` but keeps the four extra TS programs, the three caches and the
  scoped shell script, and leaves gates coupled to a file format.
- **Shard `output/` only (RFC 0097's artifact half).** Fixes file size, not
  the process-per-gate cost or the scoping bugs.
- **SQLite as the store.** See the measurements above; revisited by the
  measurement story.
- **Change the log lines and update the parsers in the same PR.** Rejected:
  historic logs are re-parsed, and a summary-line format edit (trails#3825)
  once emptied `test_compare_stats` for six weeks before trails#5721 added a
  guard.
- **Have the sync read `scoped` job logs as well.** Rejected: log text has
  nowhere to carry coverage, which is the reason for the artifact.

## Rollout

Stories are in `stories/`. Each phase's stories may run in parallel unless a
`deps` edge says otherwise.

0. **Existing defect** — `sync-stats-api-compare-regex-drops-hyphenated-packages`.
   No dependencies; lands first.
1. **Contract and baseline** —
   `parity-stats-contract-fixtures-and-summary-shape`,
   `stats-contract-scoped-run-cannot-touch-full-series`,
   `parity-baseline-wall-time-and-memory`.
2. **Fact index** — `parity-fact-index-schema-and-query-api`,
   `parity-fact-index-ts-facts-from-one-program`,
   `parity-fact-index-ruby-facts`, `parity-fact-index-shard-store-measured`.
3. **Harness** — `parity-equivalence-harness-diffs-old-and-new`,
   `parity-equivalence-advisory-ci-job-and-scoreboard`.
4. **Runner and CLI** — `parity-gate-definition-and-ratchet-kinds`,
   `parity-check-cli-beside-the-old-bin`,
   `parity-check-changed-scopes-in-process`,
   `parity-explain-absorbs-rails-find`.
5. **Heaviest gates first** — `parity-engine-compare-gate`,
   `parity-engine-calls-gate`, `parity-engine-call-args-gate`,
   `parity-engine-extra-surface-gate`.
6. **Remaining gates** — `parity-engine-mark-gates-params-blocks-predicates`,
   `parity-engine-mark-gates-arms-parents-exports-returns`,
   `parity-engine-tag-and-receipt-gates`,
   `parity-engine-pins-ledger-and-class-paths`,
   `parity-engine-own-program-gates`,
   `parity-engine-merge-base-count-gates`,
   `parity-engine-test-compare-gates`, `parity-engine-report-commands`,
   `parity-engine-generated-manifests-and-writers`,
   `parity-engine-drift-moves-and-skip-stories`.
7. **Stats** — `parity-stats-v1-artifact-with-coverage`,
   `stats-sync-reads-parity-stats-artifact`,
   `package-summary-schema-pin-and-coverage-states`.
8. **Cutover** — `parity-cutover-scoreboard-criteria-and-signoff`,
   `parity-cutover-ci-runs-the-new-runner`,
   `parity-remove-old-paths-and-collapse-cli`.
9. **Optional** — `parity-warm-index-watch-mode`.

Phases 2 to 6 can overlap phase 7; phase 8 depends on all of them.

**Size.** 35 stories, about 18,000 estimated lines, every story at or under
the 700 ceiling. The estimates assume a gate port reuses the old module's pure
functions by import. Three ports are the likeliest to exceed one PR, and each
says so and says to file the remainder rather than fan out:
`parity-engine-compare-gate` (`compare.ts` is 7,948 lines),
`parity-engine-test-compare-gates` and
`parity-remove-old-paths-and-collapse-cli`. Expect the story count to grow by
a third; the phase order does not change.

**Ordering against RFC 0280.** `0280-package-owned-parity-config` is moving
the enrollment lists while this RFC is built. Neither blocks the other: a gate
definition reads its enrollment through the loaded config, and the coverage
block reports whatever set applied.

## Verification

- The contract suite passes unchanged from its first commit to the last
  cutover commit; no fixture expectation is edited after
  `sync-stats-api-compare-regex-drops-hyphenated-packages` lands.
- `api_compare_stats` holds a row for every package the compare printed,
  hyphenated ones included.
- The advisory scoreboard shows zero diff for every gate over 20 consecutive
  `main` runs before that gate's cutover.
- After cutover, against the baseline story's recorded numbers:
  - `parity check --changed` for a one-package diff takes at most half the
    wall time of `pnpm parity:changed` for the same diff;
  - a full `parity check` takes at most the wall time of the full comparison
    job's gate steps and no more peak RSS than its largest step;
  - the gate stack starts one Node process, plus the Ruby extractors.
- No gate module calls `ts.createProgram` or `createSourceFile` or reads
  `ts-api.json` or `rails-api.json`; the only callers left are
  `lib/engine/extract/` and the `stay` commands in the disposition table.
- The root `package.json` has no `parity:*:tighten`, `:report`, `:ci` or
  `:reseed` script.
- Every stats row written after the migration has a non-null `scope`, and a
  scoped artifact fed to the sync changes zero full-series rows (the contract
  test).

## Open questions

1. **Is `parity-next` the right temporary bin name?** Recommendation: yes; it
   exists only until cutover and never appears in a root script.
2. **Are 20 consecutive zero-diff `main` runs and a 7-day artifact soak the
   right thresholds?** Recommendation: start there; the operator may change
   either on the cutover story, in writing.
3. **Per-gate or batched cutover?** Recommendation: batched by the phase 5 and
   6 story groups, so each batch removes one group of CI steps. The cutover
   stories are written to allow either.
4. **Should the Ruby side move to per-file shards in this RFC, or keep one
   Ruby extract per source and shard its output?** Recommendation: shard the
   output; the extractor stays as it is.
5. **Does RFC 0097's artifact half close as superseded?** Recommendation:
   yes, once the fact index stories are `done`; its register half stays.
6. **Does the trailmap repo read any stats table by a column list that the
   added `scope` / `coverage_hash` columns or the widened unique index would
   break?** Recommendation: `stats-sync-reads-parity-stats-artifact` checks
   and lists every reader before it migrates; if one breaks, the columns move
   to a side table keyed by row id.
7. **Who backfills `coverage_hash` for historic rows?** Recommendation:
   nobody; `NULL` means "unknown population" and trends start at the first
   artifact-fed row.

## Changelog

- 2026-12-08: initial RFC
