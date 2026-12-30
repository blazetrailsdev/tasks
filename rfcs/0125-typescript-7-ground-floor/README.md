---
rfc: "0125-typescript-7-ground-floor"
title: "Make TypeScript 7 the ground-floor version for trails"
status: draft
created: 2026-08-25
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - scripts
  - "trails-tsc"
  - "tsc-core"
  - "activerecord-cli"
  - "trailties"
  - "activerecord"
  - "activesupport"
  - "activemodel"
  - "parity"
  - "website"
clusters:
  - "build-infra"
priority: 7
---

# RFC 0125 — Make TypeScript 7 the ground-floor version for trails

## Recommendation

**Proceed. Make TypeScript 7 the ground-floor version for trails, targeting
the 7.1 line, now.**

trails is pre-release with no external dependents, so this is not a
compatibility migration with a cost to weigh — it is a choice of baseline while
that choice is still free. The RFC therefore recommends the **newest** target
rather than the safest one: pin an exact `7.1.0-dev` nightly now and move to
7.1 stable when it ships (2026-11-24). Writing against 7.1's API today means
the code we write is the code we keep.

Measured on this repo, cold full-monorepo `tsc --build` on a quiet host:

| compiler                          | wall      | vs 5.9.3  | diagnostics                |
| --------------------------------- | --------- | --------- | -------------------------- |
| `typescript@5.9.3` (today)        | 91.75s    | —         | 0                          |
| `typescript@7.0.2`                | **9.73s** | **9.4×**  | 2                          |
| `typescript@7.1.0-dev.20260825.1` | **8.47s** | **10.8×** | 10, from **2 root causes** |

### Why 7.1 rather than 7.0.2

7.1 is strictly more API for the same build, and two of its additions land
directly on our code:

- **`transpileModule` returns.** `trailties`' `parseTs()` needs no rewrite at
  all on 7.1 — an import-path change, not a port. On 7.0.2 it needs
  reimplementing on `getSyntacticDiagnostics`.
- **`Program.emit`, `EmitResult`, `parseCommandLine`, `readConfigFile`,
  `parseJsonConfigFileContent`, `LanguageService`** — 115 new exported names
  over 7.0.2. `activerecord-cli`'s `tsc-wrapper` has emit and config-parsing
  needs that 7.0.2 cannot serve.

Targeting 7.0.2 means writing shims for things 7.1 gives us in thirteen weeks.
Given no external dependents, that trade is not worth making.

### What 7.1 still does not give us

**Updated 2026-12-30 by § "Re-check on TypeScript 7.1.2".** Both gaps are still open on 7.1.2. A build API
now exists but is internal, and the plugin gap also holds back the models plugin
that `trails new` installs. The paragraph below is the August finding.

`trails-tsc`'s two gaps are **unchanged on the newest code** — verified against
`7.1.0-dev.20260825.1` by both a content grep of `dist/` and the exported-name
index: there is **no solution-builder, build, or watch API at all**. So
`@blazetrails/trails-tsc` keeps a pinned 5.x for its `trails-tsc-views` binary.
That package serves the TSE views pipeline, which is roadmap-stage (ActionView
8.2% of API surface, P3) — it is not on the ground-floor path and does not
block this RFC.

### The two root causes in the 7.1 build

Ten diagnostics, two defects, both ours and both narrow:

1. **`activesupport/src/yaml.ts:23` — `TS2883`.** The inferred type of
   `{ parse, stringify }` cannot be named portably without referencing a
   `node_modules/yaml/dist/parse/cst` path. This is a _stricter portability
   check new in the 7.1 line_, and its consequence is that
   **`activesupport/dist/yaml.d.ts` never emits** (verified: only `yaml.js` and
   `yaml.js.map` are written). The other **7** diagnostics — 5× `TS7016`
   "could not find a declaration file for `@blazetrails/activesupport/yaml`"
   across `actionview`, `activemodel`, `activerecord`, plus 2× `TS7006` implicit
   `any` flowing from that untyped import — are all downstream of it. One type
   annotation clears eight diagnostics.
2. **`trailties/src/application.ts:41,45` — `TS4094` ×2.** The anonymous
   `executor` / `reloader` class expressions over `#private`-bearing bases.
   Present on 7.0.2 as well.

Neither is a TypeScript regression. `TS2883` is a real portability defect that
5.9.3 was silently tolerating while emitting a declaration file — arguably worth
fixing on its own merits.

### A correction worth surfacing

`packages/trails-tsc/src/cli.ts:6-10` says `activerecord` publishes the
user-facing `trails-tsc` bin. It does not — **`activerecord-cli` does**
(`bin/trails-tsc.js`). The example app's `typecheck` script resolves to
`activerecord-cli`'s tsc-wrapper, which is the migratable one. The blocked
package (`@blazetrails/trails-tsc`) publishes only `trails-tsc-views`. This
distinction is load-bearing for the whole recommendation, and the stale comment
is what obscured it.

### The build cost is paid eleven times per CI run, not once

Measured 2026-09-23 on green `main` run 35872727737 (trails), which is the
strongest argument for this RFC that the original draft did not make.

`pnpm build` does not run once in CI. It runs in **11 separate jobs**, each
compiling the workspace from scratch:

| job                                 | `pnpm build` |
| ----------------------------------- | ------------ |
| Active Record SQLite :memory: Tests | 64s          |
| Active Record PostgreSQL Tests (1)  | 64s          |
| Active Record MariaDB Tests (2)     | 64s          |
| Rails API/Test Comparison           | 63s          |
| Active Record SQLite Tests (1)      | 63s          |
| Active Record SQLite Tests (2)      | 62s          |
| Active Record MariaDB Tests (1)     | 61s          |
| Build & Type Check                  | 59s          |
| Active Record PostgreSQL Tests (2)  | 57s          |
| Guides Code Type Check              | 48s          |
| Unit Tests                          | 42s          |
| **total**                           | **647s**     |

That is **10.8 minutes of runner time per run** spent compiling the same tree
eleven times, plus ~60s sitting on the critical path of every long-pole lane.

The `cache-build` composite action was built to remove exactly this
(`0028-ci-cost-optimization/cache-build-dist-across-jobs`, trails#3392), and it
**cannot hit on a PR that changes source** — its key is an exact content hash of
`packages/**/src/**` with no `restore-keys`, so any source edit misses by
construction. The run above confirms it: `Cache not found for input keys:
build-v1-Linux-f60646f8…`. That exact-match design is _correct_ and must not be
relaxed — a restored stale `.tsbuildinfo` makes `tsc --build` skip projects
whose dependency `.d.ts` changed, which is how a cross-package signature break
reaches green CI. The cache is therefore structurally limited to re-runs of an
unchanged commit, and the redundant compile is not removable by caching.

At the measured 10.8× it is removable by **compiler speed**: 647s becomes
roughly 60s across the same eleven jobs, with no change to the cache's safety
property. This is tracked as its own story in RFC `0000-ci-cost-round-2`
(`build-cache-cannot-hit-on-source-changing-pr`), which records the measurement
and names this RFC as the remedy.

## Motivation — pick the baseline while it is still free

trails is pre-release software with no external dependents. That is the whole
motivation: there is no compatibility cost to amortise, no users to break, and
no migration window to negotiate. There is only a question of which TypeScript
we build the next several years of this codebase on, asked at the one moment
when the answer costs nothing.

The measured facts say the newest answer is also the cheapest one. TS 7.1 builds
this repo **10.8× faster** than 5.9.3, its declaration output differs from
5.9.3's in **14 of 3,338 files, all benign**, and its entire diagnostic delta is
**two defects of our own** — one of which (`TS2883`) is a real portability bug
5.9.3 was hiding while emitting a `.d.ts` that should not have emitted.

### The published contract is wrong today

Three published packages declare `typescript` peers, and all three are wrong for
a TS 7 user: `@blazetrails/trails-tsc` and `@blazetrails/trailties` at `^5.0.0`
(which excludes TS 7 outright), and `@blazetrails/activerecord` at `>=5.0.0`
(which admits TS 7 and then fails, because `./type-virtualization/*` needs
`ts.createSourceFile`-from-text). With no external dependents this harms nobody
today — it is a correctness item, not an urgency — but it is the literal
declaration of the floor, so it is an early story.

### The secondary case: what staying on 5.x costs

Recorded because the superseded RFC asserted two costs — that typecheck is "the
CI long pole" and that the cold pre-commit path costs "~60s" — without ever
measuring them. Both turn out to be wrong. This is **not** the argument for the
RFC and on its own would not carry one, but a future re-evaluation deserves real
numbers with reproducible methods rather than a second round of assertions.

Every number below records its method so it can be re-run, and states the host
load average it was taken under.

### CI cost

Method: `gh api repos/blazetrailsdev/trails/actions/workflows/242258170/runs`
over the 500 most recent completed `pull_request` runs (spanning 15 days,
2026-08-10 → 2026-08-24), then `/jobs` for the 200 most recent
success-or-failure runs (170 resolved). Durations are
`completed_at - started_at` per job.

| Job                                | n   | median                    | p90   |
| ---------------------------------- | --- | ------------------------- | ----- |
| Active Record SQLite Tests         | 155 | **10.9m**                 | 12.1m |
| Active Record PostgreSQL Tests (2) | 140 | 8.6m                      | 9.4m  |
| Active Record MariaDB Tests (1)    | 140 | 8.1m                      | 8.7m  |
| Unit Tests                         | 149 | 4.6m                      | 5.4m  |
| Rails API/Test Comparison          | 168 | 3.8m                      | 4.7m  |
| **Build & Type Check**             | 170 | **1.4m**                  | 1.6m  |
| **Virtualized DX Type Tests**      | 155 | **1.4m**                  | 1.5m  |
| Guides Code Type Check             | 170 | _skipped in 170/170 runs_ | —     |
| **whole PR run, wall-clock**       | 152 | **12.9m**                 | 18.4m |

Two facts kill the CI argument:

- **`Build & Type Check` is not on the critical path.** Every job in
  `.github/workflows/ci.yml` declares `needs: changes` and nothing else — they
  all fan out from `Detect changed paths` in parallel. `Build & Type Check`
  blocks no other job. A 10× speedup on a 1.4m job that runs alongside a 10.9m
  job saves **0 minutes of PR turnaround**.
- **`Guides Code Type Check` never runs.** It was skipped in all 170 sampled
  runs (it is gated on a label/path). It costs nothing today.

The only real CI saving is runner-minutes:

- Total runner time per PR run: **50.1m** across all jobs.
- `Build & Type Check` + `Virtualized DX Type Tests`: **2.55m per run = 5.1%**
  of runner time.
- Merge volume: 500 runs / 15 days = **33 PR runs/day ≈ 233/week**.
- Aggregate: **≈ 9.9 runner-hours/week** on typecheck jobs. A 10× compiler
  would recover **≈ 8.9 runner-hours/week** and zero wall-clock.

At GitHub-hosted `ubuntu-latest` list pricing ($0.008/min for a 2-core runner),
8.9 h/week ≈ **$4/week ≈ $220/year**. _(Unmeasured: whether these jobs run on
hosted or self-hosted runners, and the actual runner SKU. If self-hosted, the
dollar figure is zero and the saving is purely host capacity.)_

### Local compile cost

Method: in a clean worktree at `origin/main`, `find … -name '*.tsbuildinfo'
-delete && rm -rf packages/*/dist scripts/dist` before each cold run, then
`/usr/bin/time -f '%e %M'`. TS 5 is the repo's pinned `typescript@5.9.3`; the
TS 7 builds use `typescript@7.0.2` and `typescript@7.1.0-dev.20260825.1`
installed in throwaway directories outside the tree and invoked by absolute
path.

**All numbers below were taken on a quiet host (load average 3–5 on 24 cores),
and anyone re-running them should do the same.** Host contention badly distorts
the absolutes: the same cold full-monorepo build measures **215s** at load 41–59
with the agent fleet live, against **91.75s** quiet — a ~2.3× inflation. The
compiler _ratio_ survives contention largely intact (10.3× loaded vs 9.4×
quiet), so a contended run can still be trusted for comparison, but never for
an absolute.

| Scenario                                                                        | 5.9.3                    | 7.0.2               | 7.1.0-dev           |
| ------------------------------------------------------------------------------- | ------------------------ | ------------------- | ------------------- |
| Cold `tsc --build`, full monorepo (18 projects)                                 | **91.75s** (3.07 GB RSS) | **9.73s** (2.90 GB) | **8.47s** (2.82 GB) |
| Cold `tsc -b packages/activerecord` (+4 refs)                                   | **69.92s**               | **8.34s**           | not measured        |
| Warm no-op `node scripts/typecheck.mjs`                                         | **0.47s**                | not measured        | not measured        |
| Incremental after one real edit to `activerecord/src/relation/query-methods.ts` | **6.36s**                | not measured        | not measured        |

**Correction to #59.** `scripts/typecheck.mjs:16` calls the cold path "~60s".
The real cold full-monorepo build is **91.75s** — the comment understates it by
~1.5× — but that path is paid **once per worktree**, not per commit. What a
developer or agent pays on every commit is the incremental path: **6.36s** after
touching an ActiveRecord file, **0.47s** when nothing changed. Neither the
comment's number nor #59's framing of it as "a real tax" survives measurement.

`scripts/typecheck.mjs` is a 29-line wrapper around `spawnSync(tsc,
["--build"])`, so its cost is exactly `tsc --build`'s.

### Editor cost — **unmeasured, and deliberately postponed**

`packages/activerecord/src` is 165,308 non-test LOC (`find … -name '*.ts' -not
-name '*.test.ts' | xargs cat | wc -l`, 2026-08-25), dwarfing the next package
(`activesupport`, 40,356). Open-to-ready and "loading…" latency in an editor
were **not measured** — this work ran headless and any number would be a guess.
No `tsconfig` in this repo declares a `plugins` array and there is no
`.vscode/settings.json`, so the TSE language-service plugin is not wired into
any editor today — there is no integration to regress or improve yet. The
measurement is parked with the views pipeline (`measure-editor-ls-latency`,
status `draft`) and is not part of the ground-floor case.

### The agent-fleet multiplier

Method: `ls -d /home/dean/github/blazetrailsdev/worktrees/*/` and `stat -c %Y`
on each worktree's `.git` file, 2026-08-25.

- **103 live worktrees**, oldest 2026-06-19, newest 2026-08-25 (67-day span).
- **57 of 103** have a populated `packages/activerecord/dist` — i.e. have paid
  at least one cold build.
- Creation rate: **2.1 worktrees/day** over the last 14 days (1.5/day over the
  full span).

At 91.75s per cold build, ~2.1 new worktrees/day is **≈3.2 min/day ≈ 0.4
hours/week** of cold-build CPU, serial-equivalent. The number is small; the
problem is that it is not serial. These builds land concurrently on a 24-core
host that CLAUDE.md already warns is saturated by parallel agents. The effect is
measurable on this RFC's own numbers: an earlier round taken at load 41–59
reported the same cold build as 215s against the 91.75s measured on a quiet
host — a ~2.3× inflation. TS 7 would cut peak cold-build CPU-seconds by ~10× and
shrink that contention window from ~1.5 minutes to under 10 seconds per worktree
bootstrap.

**Unmeasured:** aggregate incremental-typecheck cost across the fleet. Commits
to `origin/main` run ~55/day over the last 30 days (`git log --oneline
--since='30 days ago' origin/main | wc -l` = 1658), and each pre-commit hook
pays the incremental path, but there is no instrumentation recording hook
invocations (including the ones that never reach a commit), so multiplying
55 × 8s would be a fabricated number rather than a measured one.

### Summary of the secondary case

| Axis              | Cost of staying on TS 5.9.3                                 |
| ----------------- | ----------------------------------------------------------- |
| PR wall-clock     | **~60s per lane** — corrected 2026-09-23; see below         |
| CI runner time    | ≈ 8.9 runner-hours/week recoverable (5.1% of total)         |
| Local cold build  | 91.75s → 8.47s per worktree bootstrap, ~2.1/day             |
| Local incremental | 6.36s per commit touching AR; no TS 7 measurement yet       |
| Host contention   | real but small: ~0.9 CPU-hours/week, concentrated in bursts |
| Editor latency    | **unmeasured** — the likeliest real win, and the open gap   |

**The "PR wall-clock: zero" row was wrong and is corrected above.** It assumed
typecheck runs only in `Build & Type Check`, which is off the critical path. It
does not: `pnpm build` runs inside all eleven jobs listed in § "The build cost
is paid eleven times per CI run", including every critical-path AR lane, where
it costs 57–64s _before_ the suite starts. Typecheck speed is therefore on the
PR critical path, not off it.

With that row corrected this is a larger cost than the section claims, though
still secondary. It is not why this RFC recommends proceeding — the published contract
being wrong is (§ Motivation). Read this section as the answer to "what do we
also get", not "why do this".

## Design

Every claim below is dated and sourced. Assume it has a shelf life; the last
version of this RFC had a 13-month one and its central fact went stale.

### Release state (verified 2026-08-25 via `npm view typescript`)

| Fact                    | Value                                        | Verified                 |
| ----------------------- | -------------------------------------------- | ------------------------ |
| `typescript@latest`     | **7.0.2**                                    | 2026-08-25, npm registry |
| 7.0.2 publish date      | **2026-07-08**                               | npm `time` field         |
| Patch releases since GA | **none** — 7.0.2 is still latest, 48 days on | 2026-08-25               |
| `typescript@next`       | `7.1.0-dev.20260825.1`                       | 2026-08-25               |
| 7.0.1-rc                | 2026-06-18                                   | npm `time` field         |

7.1 has **not** shipped. It exists only as nightlies.

### The 7.1 schedule is published and dated

Source: [TypeScript 7.1 Iteration Plan, microsoft/TypeScript#63703][iter]
(re-fetched 2026-09-23; the issue was last edited 2026-09-12).

**The schedule slipped after this RFC was written.** Every milestone moved, and
the 2026-11-10 date the RFC originally recorded as _Stable_ is now the **RC**.
Stable is two weeks later than first planned.

| Milestone      | Date (2026-09-23) | As written 2026-08-25 |
| -------------- | ----------------- | --------------------- |
| Beta prep      | 2026-10-02        | 2026-09-04            |
| **7.1 Beta**   | **2026-10-06**    | 2026-09-09            |
| RC prep        | 2026-11-06        | 2026-10-16            |
| 7.1 RC         | 2026-11-10        | 2026-10-20            |
| Stable prep    | 2026-11-20        | 2026-11-06            |
| **7.1 Stable** | **2026-11-24**    | 2026-11-10            |

Confirmed against npm on 2026-09-23: `latest` is still `7.0.2` and the only 7.1
artifacts published are `next` nightlies (`7.1.0-dev.20260923.1` that day). No
7.1 beta exists yet, so the "pin an exact nightly now" recommendation below is
unchanged — only its end date moved.

The plan's "Language and Compiler" section names three APIs for stabilization:
**Content Mapper API**, **Emit API**, and **Language Service API**. It does
**not** list plugin hosting, solution-builder/`--build` driving, or config
parsing as distinct objectives.

### TypeScript 7.0.2 ships a programmatic API under `unstable/`

The [TypeScript 7.0 GA post][ga] (2026-07-08) says TS 7.0 "does not yet ship
with an API." That is true of the _stable_ API and of the `import ts from
"typescript"` entry point — 7.0.2's `"."` export resolves to `lib/version.cjs`
and nothing else. But the package **does** ship a real, substantial programmatic
surface under `unstable/` subpaths. Verified 2026-08-25 by installing
`typescript@7.0.2` and reading `package.json#exports` plus the shipped `.d.ts`:

```jsonc
"./unstable/sync"          → dist/api/sync/api.js      (API, Snapshot, Project,
                                                        Program, Checker, Emitter)
"./unstable/async"         → dist/api/async/api.js
"./unstable/fs"            → dist/api/fs.js            (createVirtualFileSystem)
"./unstable/proto"         → dist/api/proto.js
"./unstable/ast"           → dist/ast/index.js         (SyntaxKind, ScriptTarget,
                                                        all node type guards)
"./unstable/ast/{is,factory,utils,scanner,visitor,clone}"
```

Shape: it is an **out-of-process RPC client**. `new API()` spawns/connects to
the Go server; `updateSnapshot()` returns a `Snapshot` of `Project`s, each with
a `Program` and a `Checker`. `unstable/fs`'s `createVirtualFileSystem(files)`
delegates `readFile`/`fileExists`/`directoryExists`/`getAccessibleEntries`/
`realpath` back to JS — this is the replacement for `ts.CompilerHost`'s
in-memory-overlay role, and it is what the virtualized DX type tests need.

The 7.1 nightly extends this materially. Diffing the exported-name sets of
`7.0.2` and `7.1.0-dev.20260825.1` (`dist/api/**/*.d.ts` + `dist/ast/**/*.d.ts`)
shows **115 new exported names**, including a `LanguageService` class,
`Program.emit(emitOnly?)`, `EmitResult`/`EmitOutput`, `API.transpileModule` /
`transpileDeclaration` (+ `*FromFile`), `API.parseCommandLine`,
`API.readConfigFile`, `API.parseJsonConfigFileContent`, `ParsedCommandLine`,
`TextEdit`, and an import-adder. The API is under active build-out and is
tracking exactly the gaps below.

### API-surface mapping for our compiler-API consumers

Superseded for 7.1.2 by § "Re-check on TypeScript 7.1.2".

**Correction to the framing inherited from #59:** this repo has **four**
compiler-API consumers, not two. `grep -rn 'from "typescript"'` across
`packages/` (2026-08-25) finds **34 import sites**. Four more consumers sit
outside this table; see § "Root-level tooling consumers" below:

| package                                   | sites | uses                                                           | status                  |
| ----------------------------------------- | ----- | -------------------------------------------------------------- | ----------------------- |
| `trails-tsc`                              | 16    | solution builder, LS plugin                                    | **blocked**             |
| `activerecord` `src/type-virtualization/` | 8     | `createSourceFile`, `createScanner`, `getLeadingCommentRanges` | **migratable on 7.0.2** |
| `activerecord-cli` `tsc-wrapper`          | 8     | `createSourceFile` + diagnostics                               | **migratable on 7.0.2** |
| `trailties` `template-builder/testing.ts` | 2     | `transpileModule`                                              | migratable on 7.1       |

`activerecord`'s is published surface — `./type-virtualization/*.js` is an
`exports` subpath backed by the `typescript: ">=5.0.0"` peer dependency.

Method: `grep -rhoE '\bts\.[A-Za-z][A-Za-z0-9_]*'` across
`packages/trails-tsc/src` and `packages/activerecord-cli/src` (2026-08-25),
then each distinct symbol checked against the exported-name index extracted
from the shipped `.d.ts` of `typescript@7.0.2` and `typescript@7.1.0-dev.20260825.1`,
with runtime spot-checks via `require("typescript/unstable/ast")`.

`✓` available · `~` reachable with rework · `✗` no equivalent

| TS 5.x symbol                                                                                                                | 7.0.2 | 7.1-dev       | TS 7 replacement / note                                                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------- | ----- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| node type guards (`isIdentifier`, `isCallExpression`, `isClassDeclaration`, … ×24)                                           | ✓     | ✓             | `typescript/unstable/ast` (runtime-verified)                                                                                                                                                                                                            |
| `SyntaxKind`, `ScriptTarget`, `ScriptKind`                                                                                   | ✓     | ✓             | `typescript/unstable/ast`                                                                                                                                                                                                                               |
| `ModuleKind`                                                                                                                 | ✓     | ✓             | `typescript/unstable/sync`                                                                                                                                                                                                                              |
| `forEachChild`                                                                                                               | ✓     | ✓             | now a **method on `Node`**, not a free function                                                                                                                                                                                                         |
| `Diagnostic`, `CompilerOptions`, `Node`, `SourceFile`, `Program` (types)                                                     | ✓     | ✓             | `typescript/unstable/sync` / `…/ast`                                                                                                                                                                                                                    |
| `getPreEmitDiagnostics`                                                                                                      | ✗     | ~             | compose `Program.getSyntactic/Semantic/Declaration/ConfigFileParsingDiagnostics`                                                                                                                                                                        |
| `createProgram`                                                                                                              | ✗     | ~             | `new API().updateSnapshot()` → `Project` → `Program`                                                                                                                                                                                                    |
| `createCompilerHost` / `createIncrementalCompilerHost`                                                                       | ✗     | ~             | `unstable/fs` `createVirtualFileSystem` — a delegating FS, not a `CompilerHost`                                                                                                                                                                         |
| `readConfigFile`, `parseJsonConfigFileContent`, `findConfigFile`                                                             | ✗     | ✓ (first two) | `API.readConfigFile` / `parseJsonConfigFileContent` / `parseCommandLine`; `findConfigFile` is a trivial upward walk                                                                                                                                     |
| `formatDiagnostics`, `formatDiagnosticsWithColorAndContext`, `flattenDiagnosticMessageText`, `sortAndDeduplicateDiagnostics` | ✗     | ✗             | pure formatting helpers; ~100 LOC to reimplement                                                                                                                                                                                                        |
| `ts.sys`, `getDefaultLibFilePath`, `ExitStatus`                                                                              | ✗     | ✗             | trivial (`node:fs`, a path join, a 3-member enum)                                                                                                                                                                                                       |
| **`createSourceFile` (parse from text)**                                                                                     | ✗     | ✗             | **no standalone text parser.** `ast/factory`'s `createSourceFile` builds from statements; `ast/scanner` is token-level only. Parsing requires routing through a `Project` over a virtual FS                                                             |
| **`createSolutionBuilder` / `createSolutionBuilderHost` / `createEmitAndSemanticDiagnosticsBuilderProgram`**                 | ✗     | ✗             | **no programmatic `--build`.** Not in the 7.1 iteration plan                                                                                                                                                                                            |
| **`LanguageServiceHost` / `ScriptSnapshot` / decorating a `LanguageService`**                                                | ✗     | ✗             | 7.1's `LanguageService` class is **server-owned with 5 methods** (`getImportAdderEdits`, `getImportEditsForSymbols`, `getReferencedSymbolsForNode`, `getSignatureUsage`, `getCompletionsAtPosition`). There is no host injection and no plugin protocol |

#### Verdict: `activerecord-cli`'s `tsc-wrapper` — **migratable today on 7.0.2**

Its work is parse-and-diagnose. `schema-ts-parser.ts` and
`schema-ts-model-parser.ts` are pure AST walks (guards + `forEachChild` +
`SyntaxKind`) — **fully covered by 7.0.2 already**, modulo `createSourceFile`'s
missing text-parse, which a virtual-FS `Project` covers.
`auto-import.ts` is the same shape. `cli.ts`'s `getPreEmitDiagnostics` +
formatting helpers are compose-or-reimplement. No solution builder, no LS
plugin. **This package is not the blocker, and it does not need to wait for
7.1** — the virtual-FS measurements below close its only real gap.

#### Verdict: `trails-tsc` — **not migratable, and not scheduled to become so**

Two of its five compiler-touching modules have no path forward:

- `src/build.ts` drives `createSolutionBuilder` / `createSolutionBuilderHost` /
  `createEmitAndSemanticDiagnosticsBuilderProgram` — programmatic `--build`.
  No TS 7 equivalent exists and none is on the 7.1 plan.
- `src/lsp-plugin.ts` (the `./ts-plugin` export) implements the
  `LanguageServiceHost`/`ScriptSnapshot` plugin contract to decorate a
  `LanguageService`. TS 7.1's `LanguageService` is a five-method read-only
  client of the Go server; there is nothing to decorate and no host to supply.

`src/host.ts`, `src/program.ts`, `src/build-views.ts` and
`src/plugins/tse-diagnose.ts` are all `createProgram`/`CompilerHost` shaped and
would be reworkable onto the snapshot API. The two above are not.

**This is the whole remaining blocker, and it is one package.**

#### Root-level tooling consumers (found 2026-09-23)

Superseded for 7.1.2 by § "Re-check on TypeScript 7.1.2".

The survey above counted the four **package** consumers of the compiler API.
It missed four more. Three are dev tooling: two at the repo root and typedoc
in the private `packages/website`. The fourth is a package test. None of them
declares its own `typescript`, so each one resolves the root `package.json` pin (`"typescript": "^5.9.3"`), which is the pin
`flip-build-to-ts7` moves. On `typescript@7.1.0-dev.20260920.1`, `exports["."]`
is `./lib/version.cjs`, which exports the version string and nothing else. So
`import ts from "typescript"` loses every compiler entry point.

Method: a `grep -rlE 'from "typescript"'` over `scripts/`, `eslint/` and
`packages/*/src` (2026-09-23), plus the declared `typescript` peer range of
every root and `packages/website` devDependency that ships a compiler-API
integration.

| consumer                                                 | what it needs from the 5.x API                                                                                                                                                                                                                                                                                                                                                                                      | status                |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `typescript-eslint` 8.70.1                               | peer `typescript: ">=4.8.4 <6.1.0"` on `latest`, and the same range on `canary` 8.70.2-alpha.5 (`npm view`, 2026-09-23). It parses every file for every `blazetrails/*` rule and backs the typed-lint `projectService` block at `eslint.config.mjs:1047-1068`.                                                                                                                                                      | **blocked upstream**  |
| `typedoc` 0.28.18 (`packages/website`, private)          | peer `typescript: "5.0.x \|\| … \|\| 5.9.x \|\| 6.0.x"` on `latest`. Runs in `docs:typedoc`, which `docs:build` calls.                                                                                                                                                                                                                                                                                              | **blocked upstream**  |
| `scripts/` parity tooling, 11 files, 10,420 lines        | `createSolutionBuilder` (`scripts/api-compare/build-freshness.ts:203`); `createProgram` + `getTypeChecker` (`extract-ts-api.ts:607,643`, `lint-calls.ts:84`, `lint-deps.ts:309,319`); `createSourceFile` + `forEachChild` (`test-compare/extract-ts-core.ts`, `mixin-declaration-drift.ts`, `ruby-compat-leaf.ts`, `strip-asany.ts`, `api-compare/{build,lint-detached-jsdoc-tags,report-duck-type-instanceof}.ts`) | **blocked**           |
| `activesupport/src/dependencies/autoload.trails.test.ts` | `transpileModule` + `createSourceFile` + two node guards, in one test                                                                                                                                                                                                                                                                                                                                               | **migratable on 7.1** |

`ts-morph` is also a root devDependency, but nothing in the tree imports it,
so it does not affect the flip.

The `scripts/` row is blocked for the same reason `trails-tsc` is. It needs
programmatic `--build`, which has no TS 7 equivalent. Its seven
`createSourceFile` walkers have no standalone text parser to move to (see the
mapping table above). Its in-process
`TypeChecker` walk also feeds every `parity:api*` gate. Moving that walk to the
out-of-process `Project` API means rewriting 10,420 lines of gate tooling whose
output has to stay byte-identical, and that rewrite is not on the ground-floor
path.

The activesupport test is not blocked. 7.1 has `transpileModule` on `API`
(`trailties/src/template-builder/testing.ts:10`), and parsing the output goes
through a `Project` the way `activerecord/src/type-virtualization/ts-api.ts`
does.

**Decision.**

- **typescript-eslint, typedoc and `scripts/`** keep a scoped 5.9.3 resolution,
  because they are dev-only tooling. Nothing in `scripts/` is published,
  `packages/website` is `"private": true`, and the lint toolchain never reaches
  a user's install. Open question 1 draws the same line for `trails-tsc`: #59's
  split was rejected because it sat under the shipped DX, and these consumers do
  not.
- **The activesupport test** moves to the 7.1 API in `flip-build-to-ts7`. It
  does not get the alias, because nothing blocks the port.

Concretely, for `flip-build-to-ts7`:

- `scripts/` import the classic API through one explicit root alias,
  `typescript-5@npm:typescript@5.9.3`. The alias is declared once and commented
  at the declaration, and `scripts/` never use the bare `typescript` specifier.
- The `typescript` peers of typescript-eslint and typedoc resolve to that same
  5.9.3. The mechanism is a new root `.pnpmfile.cjs` with a `readPackage` hook;
  trails has no pnpmfile today. For `typescript-eslint`, `@typescript-eslint/*`,
  `ts-api-utils` and `typedoc`, the hook deletes the `typescript` peer and adds
  `typescript: "5.9.3"` as a dependency. The flip verifies the result with
  `pnpm why typescript`.

  Three mechanisms were tried on 2026-09-23 in a scratch workspace that matches
  trails' toolchain: pnpm 12.3.4 (trails' `packageManager`), Node 24.16.0,
  root `typescript@7.1.0-dev.20260920.1` and `typescript-eslint@8.70.1`, with
  `typedoc@0.28.18` in a workspace package the way `packages/website` has it.
  Settings went in `pnpm-workspace.yaml`, where pnpm 12 reads them. Only the
  hook moved the peer:

  | mechanism                                                                           | what the typescript-eslint and typedoc peers resolve to              |
  | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
  | `overrides` (`"typescript-eslint>typescript": "npm:typescript@5.9.3"` and siblings) | 7.1, because overrides do not reach peer resolution                  |
  | `packageExtensions` (`dependencies: { typescript: "5.9.3" }`)                       | 7.1, because the peer wins over a same-named dependency              |
  | `.pnpmfile.cjs` `readPackage` (peer → dependency)                                   | **5.9.3**, with the root `typescript` and the `tsc` bin still on 7.1 |

  With the hook in place, a `projectService` typed-lint run fired
  `@typescript-eslint/no-unnecessary-type-assertion`, and `typedoc` generated
  HTML, reporting "Using TypeScript 5.9.3". The same three results reproduce on
  pnpm 10.27.0 outside a workspace.

- The shipped DX (the `tsc` bin, `pnpm build`, `pnpm typecheck`, and every
  published package's resolution) is 7.x only. `trails-tsc` is still the one
  published package that resolves 5.x.

This residue retires per consumer:

- typescript-eslint and typedoc, when each publishes a peer range that admits 7.x.
- `scripts/`, when TS 7 ships a programmatic build API.

`recheck-ts7-api-surface` re-checked all three on 7.1.2: see § "Re-check on TypeScript 7.1.2".

### What the virtual FS closes (measured 2026-08-25, TS 7.0.2)

`typescript/unstable/fs`'s `createVirtualFileSystem` / `FileSystem` delegation
turned out to close the largest gap in the table above. This was verified by
building working probes against `typescript@7.0.2`, not by reading `.d.ts`.

**Text parsing works.** A virtual FS holding a tsconfig + one source file, opened
via `new API({ fs })` → `updateSnapshot({ openProjects })` → `Program.getSourceFile()`,
returns a real AST. The `unstable/ast` guards (`isCallExpression`, `isIdentifier`,
`isPropertyAccessExpression`) and `node.forEachChild` all work on it, and a walk
over a schema-shaped file extracted exactly the call names
`schema-ts-parser.ts` extracts. On
`packages/activerecord/src/test-helpers/test-schema.ts` (2,034 lines) both
compilers produce **identical node counts (5,686)**.

| same file, same dense walk | TS 5.9.3                    | TS 7.0.2 via virtual FS     |
| -------------------------- | --------------------------- | --------------------------- |
| parse                      | 71.0ms (`createSourceFile`) | **5.5ms** (`getSourceFile`) |
| dense walk, 5,686 nodes    | 1.4ms                       | 3.5ms                       |
| total, warm process        | 72.4ms                      | **9.0ms**                   |
| one-time `API` spawn       | —                           | ~99ms                       |

The AST is shipped over the wire **once** and materialized locally — the walk is
not per-node RPC. The walk is 2.5× slower (remote node materialization) but the
parse win dominates from the second file onward. For a one-shot CLI parsing a
single file, TS 7 is roughly a wash (108ms vs 72ms).

**The real-FS + in-memory overlay pattern works** — the `tsc-wrapper` case. An
in-memory tsconfig and source, type-checked against the real on-disk
`activerecord` project, correctly reported
`TS2322: Type 'number' is not assignable to type 'string'`, with 2 overlay hits
and 64 real-FS fallthroughs (`readFile` returning `undefined` falls through to
disk, per the documented contract).

**Diagnostics arrive pre-flattened** as
`{ fileName, pos, end, code, category, text }`. This removes the need for
`flattenDiagnosticMessageText` entirely, and `computeLineStarts`
(`unstable/ast/scanner`) converts `pos` to line/column — so `formatDiagnostics`
is a short reimplementation rather than a gap.

#### What it does **not** close: `--build`

For 7.1.2, see § "Re-check on TypeScript 7.1.2": the internal build API does read source through `fs`.

`trails-tsc/src/build.ts` is not merely a `--build` driver — it is a
**virtualizing** build. `buildCompilerHost` (`src/host.ts`) intercepts `readFile`
so plugins rewrite source text before the compiler sees it, and
`remapDiagnostics` maps diagnostics from the virtualized text back to the
user's original coordinates via cached line deltas. Two consequences:

- **Shelling out to `tsc --build` cannot replace it.** The CLI compiles what is
  on disk and exposes no filesystem hook. This was the cheapest hoped-for escape
  and it is structurally unavailable.
- **The API gets halfway.** `unstable/fs`'s `readFile` hook is a direct analogue
  of `buildCompilerHost` — opening all 18 project configs fired **16,233**
  `readFile` callbacks into JS, with a targeted file intercepted 4×. So the
  virtualization mechanism ports cleanly.

But the API hands back _projects_, not a _build_. Opening the root
`tsconfig.json` yields **1** project with 0 root files — the reference graph does
not expand. Opening all 18 configs explicitly works (18 projects, 6.2s), but
without `--build` semantics: `activerecord`'s full semantic check then reports
**712 diagnostics against `tsc --build`'s 2**, because module resolution follows
`node_modules/@blazetrails/arel/src/*.ts` instead of redirecting to
`../arel/dist/*.d.ts` the way `references` does. There is also no up-to-date
checking, no build ordering, and no emit at all in 7.0.2 (`Program.emit` arrives
in 7.1). Rebuilding those **is** reimplementing the solution builder.

`trails-tsc` therefore stays blocked on both counts, and this is now a measured
conclusion rather than an inference from the missing exports.

### Re-check on TypeScript 7.1.2 (2026-12-30)

`npm view typescript dist-tags` on 2026-12-30: `latest` 7.1.2, `rc` 7.1.1-rc, `next`
7.2.0-dev.20261217.1. This section re-runs § "API-surface mapping" against the shipped `.d.ts` of
`typescript@7.1.2` (git head [`715a8bf8`][ts712]) and replaces it where the two disagree. Trails
still pins `7.1.1-rc`; `typescript-7-1-final-pin` moves it.

| gap                          | closed in 7.1.2? | why                                                                                                                                                          |
| ---------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| programmatic `--build`       | **no**           | It works at runtime and builds virtualized source, but it is [`@internal`][bo-internal], left out of the `.d.ts`, and outside the 7.x compatibility promise. |
| language-service plugin host | **no**           | [`CompilerOptions.plugins`][plugins] is "parsed only so tools can report that native TypeScript does not support them".                                      |

So `port-trails-tsc-to-ts7-api` stays blocked, on the build (`tsc-core`'s `build.ts` and `host.ts`)
and the two editor plugins (`trails-tsc`'s `lsp-plugin.ts` and `activerecord-cli`'s `ts-plugin.ts`).
Everything else it covers can be ported now.

`✓` public · `~` reachable with rework · `!` runs, but internal · `✗` no equivalent

| TS 5.x symbol                                                                                              | 7.1.2 | TS 7.1.2 replacement                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------- |
| node type guards, `SyntaxKind`, `ScriptTarget`, `ScriptKind`                                               | ✓     | `typescript/ast`                                                                                                                      |
| `ModuleKind`; `Diagnostic`, `CompilerOptions`, `Program` types                                             | ✓     | `typescript/sync`                                                                                                                     |
| `forEachChild`                                                                                             | ✓     | a method on `Node`                                                                                                                    |
| `createScanner`, `getLeadingCommentRanges`                                                                 | ✓     | `typescript/ast/scanner`                                                                                                              |
| **`createSourceFile` (parse from text)**                                                                   | ✓     | **was ✗.** `API.createSourceFile(fileName, text)` returns a lease whose `sourceFile` is the AST. Run on 7.1.2; no project needed      |
| `createProgram`                                                                                            | ✓     | `API.createProgram`, or `createSnapshot({ openProjects })`                                                                            |
| `createCompilerHost`, `createIncrementalCompilerHost`                                                      | ~     | `new API({ fs })` callbacks, or `createFileSystemLayer` for a fixed set of files (`typescript/fs`). `createVirtualFileSystem` is gone |
| `getPreEmitDiagnostics`                                                                                    | ~     | composed from the `Program` getters; done in `activerecord-cli`'s `ar-program.ts`                                                     |
| `readConfigFile`, `parseJsonConfigFileContent`                                                             | ✓     | the same names on `API`, plus `parseConfigFile`                                                                                       |
| `findConfigFile`, `ts.sys`, `getDefaultLibFilePath`, `ExitStatus`                                          | ✗     | trivial                                                                                                                               |
| `formatDiagnostics`, `formatDiagnosticsWithColorAndContext`, `sortAndDeduplicateDiagnostics`               | ✓     | **was ✗.** Exported from `typescript/sync`                                                                                            |
| `flattenDiagnosticMessageText`                                                                             | ✓     | **was ✗.** `flattenDiagnosticMessage` takes the whole diagnostic                                                                      |
| `transpileModule`, `Program.emit`                                                                          | ✓     | `API.transpileModule`, `Program.emit`, `emitToString`                                                                                 |
| **`createSolutionBuilder`, `createSolutionBuilderHost`, `createEmitAndSemanticDiagnosticsBuilderProgram`** | !     | `API#createBuildOrchestrator`. See below                                                                                              |
| watch builder                                                                                              | ✗     | none                                                                                                                                  |
| **`LanguageServiceHost`, `ScriptSnapshot`, decorating a `LanguageService`**                                | ✗     | `LanguageService` has six methods, all queries. There is no host to supply and nothing to decorate                                    |

#### `createBuildOrchestrator` does build virtualized source

The probe is a two-project solution, `b` referencing `a`. A `readFile` callback adds a member to
`a/src/post.ts` that is not on disk, and `b` uses it:

```js
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { serverFS } from "typescript/fs";
import { API } from "typescript/sync";

const cwd = mkdtempSync(join(tmpdir(), "orchestrator-"));
const write = (path, text) => {
  mkdirSync(dirname(join(cwd, path)), { recursive: true });
  writeFileSync(join(cwd, path), typeof text === "string" ? text : JSON.stringify(text));
};
const compilerOptions = {
  composite: true,
  outDir: "dist",
  rootDir: "src",
  module: "nodenext",
  types: [],
};
write("tsconfig.json", { files: [], references: [{ path: "a" }, { path: "b" }] });
write("a/tsconfig.json", { compilerOptions, include: ["src"] });
write("a/src/post.ts", "export class Post {}\n");
write("b/tsconfig.json", { compilerOptions, include: ["src"], references: [{ path: "../a" }] });
write(
  "b/src/use.ts",
  'import { Post } from "../../a/src/post.js";\nexport const t: string = new Post().title;\n',
);

const names = "directoryExists fileExists getAccessibleEntries realpath stat writeFile removeFile";
const fs = Object.fromEntries(names.split(" ").map((name) => [name, serverFS.useOS]));
fs.readFile = (path) =>
  path.endsWith("a/src/post.ts")
    ? "export class Post { declare title: string; }\n"
    : serverFS.useOS;

for (const options of [{ fs: undefined }, { fs }]) {
  const api = new API({ cwd, ...options });
  const orchestrator = api.createBuildOrchestrator([cwd], { cwd });
  orchestrator.clean();
  const { status, diagnostics = [] } = orchestrator.build();
  console.log(
    status,
    diagnostics.map((d) => d.text),
  );
  api.close();
}
console.log(readFileSync(join(cwd, "a/dist/post.d.ts"), "utf8"));
```

Run it as an `.mjs` file beside an installed `typescript@7.1.2`. It prints status 2 with TS2339's text,
then status 0 and no errors, then a `post.d.ts` that has `title`. The other rows below are variations on
it.

| check                                           | result on 7.1.2                                                                                                                                                                                                            |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| without the virtual text                        | TS2339 in `b`, status 2                                                                                                                                                                                                    |
| with it                                         | status 0. `a/dist/post.d.ts` has the virtual member, and `b` reads it through the reference                                                                                                                                |
| second build                                    | nothing rebuilt                                                                                                                                                                                                            |
| virtual text changes, file on disk does not     | nothing rebuilt. `tsc-core`'s TS 5 build does the same, so this is parity                                                                                                                                                  |
| virtual text changes and the file's mtime moves | both projects rebuilt, new text emitted                                                                                                                                                                                    |
| diagnostics                                     | returned as data with virtual positions, so `remapDiagnostics` in `ar-program.ts` applies                                                                                                                                  |
| `clean()`                                       | deletes outputs and lists them                                                                                                                                                                                             |
| `{ dry: true }`, `{ force: true }`              | **ignored. A `dry` call really builds and writes.** The client sends the flags flat; the [server][bo-params] reads them from `buildOptions`. Passing `{ buildOptions: { dry: true } }` works. Same on 7.2.0-dev.20261217.1 |
| `verbose`                                       | no output: the server's build writer is [`io.Discard`][bo-discard], so `onStatus` has no source                                                                                                                            |
| response                                        | status, diagnostics and three counts. No per-project up-to-date reason                                                                                                                                                     |

What is missing is a **public** `API#createBuildOrchestrator`. The TypeScript team
[says][api-status] that watch, incremental and build orchestrator APIs "will not land as stable in
7.1 but may be added in future releases", and that this method is `@internal` and excluded from the
declaration files.

`readFile` is also told only the path, not the project. `pluginFactory` in `build.ts` makes one
plugin set per config, so a port has to map each file to its project itself.

#### Content mappers replace part of the plugin, and only for `.tse`

7.1 has a new extension point, [content mappers][mapper-schema]: a separate process, named in
`tsconfig.json`, that turns a file into TypeScript text plus a position map. The probe registered a
mapper for `.tse`, then for `.ts`:

| check                               | result on 7.1.2                                                                                                      |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `.tse` with `tsc -p` and `tsc -b`   | works. The error is at its position in the template, and `view.d.tse.ts` is emitted. No JavaScript is emitted for it |
| `.tse` through `API` `openProjects` | works                                                                                                                |
| `.tse` through the orchestrator     | fails with TS18099. Works on 7.2.0-dev.20261217.1 ([microsoft/TypeScript#65670][mapper-pr])                          |
| `.ts`                               | **refused**, TS18066: an extension that [ends in a built-in one][mapper-reserved] cannot be registered               |

Every run needs `--runExternalCode`. The editor side was not tested.

So a mapper can take over the template half of `trails-tsc/lib/lsp-plugin.ts`. It cannot take over
its `promiseConditionDiagnostics`, which need a type checker, or any of
`activerecord-cli/lib/ts-plugin.ts`, which rewrites `.ts` model files. That second plugin is shipped
DX now: `trails new` writes `@blazetrails/trails-tsc/ts-plugin` into the app's `tsconfig.json`, and
it loads the models plugin.

#### Cost of the rewrite alternative

§ "Alternatives considered" rejects rewriting `trails-tsc` to do without the two APIs. Costed on
2026-12-30. Current sizes are `wc -l`; new sizes are estimates.

| piece                      | today                                                | rewrite                                                                                              | new LOC (est.) | what is lost                                                                                                                      |
| -------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| build                      | `tsc-core` `build.ts` + `host.ts`, 216 lines         | write the virtualized sources to a shadow tree, run `tsc -b` there, and map paths and positions back | 400–600        | in-place outputs and `.tsbuildinfo`; relative paths out of the tree need rewriting                                                |
| build, on the internal API | the same 216 lines                                   | `createBuildOrchestrator` with a `readFile` callback, and an exact `typescript` pin                  | 200–300        | any promise that the next 7.x still has it                                                                                        |
| `.tse` in the editor       | `lsp-plugin.ts`, 233 lines                           | a content mapper process, and `contentMappers` in the generated `tsconfig.json`                      | 250–400        | promise-condition diagnostics in the editor; works only where external code is trusted                                            |
| models in the editor       | `ts-plugin.ts`, 992 lines, with 1,049 lines of tests | generate declaration files for the models on disk                                                    | not estimated  | unsaved edits do not show until the generator runs. Needs its own design, since it replaces virtualization rather than porting it |

**Decision: still rejected, and still waiting on upstream.** The build and `.tse` rows are
affordable, but the models row has no TS 7 mechanism, so doing the others leaves 5.x in place under
the editor. If the 5.x build ever becomes a problem on its own, the internal-API row is the cheap
one.

#### Tools that hold an older `typescript`

Checked with `npm view` on 2026-12-30.

| tool                                        | `typescript` range                             | trails resolves | can leave now?                                                                                                              |
| ------------------------------------------- | ---------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `typescript-eslint` 8.79.0                  | `>=4.8.4 <6.1.0`, same on `canary`             | 6.0.3           | no. [typescript-eslint#13496][tse-issue] tracks it                                                                          |
| `ts-api-utils` 2.5.1                        | `>=4.8.4`                                      | 6.0.3           | no. It goes with typescript-eslint                                                                                          |
| `@vitest/eslint-plugin` 1.6.30              | `>=6.0.0`                                      | 6.0.3           | no. It goes with typescript-eslint                                                                                          |
| `typedoc` 0.28.20                           | `5.0.x` to `6.0.x`                             | 6.0.3           | no. [typedoc#3098][typedoc-issue] tracks it, with no date                                                                   |
| `@sveltejs/kit` 3.7.0                       | `^6.0.0 \|\| ^7.1.0`                           | 5.9.3           | **yes.** `svelte-kit sync` ran with only 7.1.2 installed. Story `svelte-kit-and-expo-leave-the-ts5-pin`                     |
| `@expo/require-utils` 58.0.6                | `^5.0.0 \|\| ^5.0.0-0 \|\| ^6.0.0 \|\| ^7.0.0` | 5.9.3           | **yes.** It loaded an `app.config.ts` with only 7.1.2 installed. Same story                                                 |
| `ts-json-schema-generator` 3.0.0            | dependency `^7.1.2` (trails has 2.10.0)        | 5.9.3           | **yes, with a port**, once the pin is 7.1.2. `openapi.ts` hands it a TS 5 `Program`. Story `port-openapi-plugin-to-ts7-api` |
| parity tooling and `scripts/`, parse only   | `typescript-5` alias                           | 5.9.3           | **in progress.** 11 files moved. See "Speed of the parse-only parity tools" below                                           |
| parity tooling and `scripts/`, type checker | `typescript-5` alias                           | 5.9.3           | **yes, once its cache key changes.** See "Speed of the parity type-checker tools" below                                     |

The parity tooling no longer uses `createSolutionBuilder`: `build-freshness.ts` runs
`tsc --build --dry`. So it stopped waiting for a build API, and § "Root-level tooling consumers" is
out of date on that point.

#### Speed of the parity type-checker tools

**Decision: port them.** For the compiler work `extract-ts-api.ts` does on `activerecord`, the largest
package, the 7.x API takes 0.62 times as long as TypeScript 5. The limit set in
`port-parity-checker-programs-to-ts7-api` was 1.5.

Measured on 2026-12-30 with 7.1.1-rc, the version trails pins, on a shared 24-core host under load.
Every checker call the extractor made was recorded with where its arguments came from, then replayed
in a fresh process on each version. Each cell is the median of three interleaved runs, so the rows do not add up to the
total exactly.

| step                             | TS 5.9.3    | 7.1.1-rc, batched | 7.1.1-rc, one request per query |
| -------------------------------- | ----------- | ----------------- | ------------------------------- |
| start, create the program, parse | 4,161ms     | 464ms             | 238ms                           |
| fetch the 391 source files       | none        | 779ms             | 505ms                           |
| walk every node in them once     | 71ms        | 356ms             | 187ms                           |
| 91,313 checker queries           | 3,018ms     | 2,786ms           | 5,997ms                         |
| **total**                        | **7,171ms** | **4,452ms**       | **6,927ms**                     |
| compared with TS 5.9.3           |             | **0.62**          | **0.97**                        |

So the port does not need batching to break even. About half the queries (47,283) repeat an earlier
one. The replay covers `activerecord`'s own program. `--package activerecord` also extracts the
packages it depends on, each in a program of its own.

| checker method                      | queries |     | checker method              | queries |
| ----------------------------------- | ------- | --- | --------------------------- | ------- |
| `getSignaturesOfType`               | 29,504  |     | `getTypeFromTypeNode`       | 1,385   |
| `getTypeAtLocation`                 | 22,709  |     | `getPropertiesOfType`       | 1,175   |
| `getReturnTypeOfSignature`          | 6,417   |     | `getIndexTypeOfType`        | 1,089   |
| `getSignatureFromDeclaration`       | 6,402   |     | `getTypeOfSymbolAtLocation` | 693     |
| `getSymbolAtLocation`               | 5,924   |     | `getAliasedSymbol`          | 688     |
| `getAwaitedType`                    | 4,656   |     | `getBaseTypes`              | 393     |
| `getPropertyOfType`                 | 2,365   |     | `getExportsOfModule`        | 391     |
| `isTupleType`                       | 2,061   |     | `getNonNullableType`        | 374     |
| `isArrayType`                       | 1,890   |     | `getTypeArguments`          | 192     |
| `getShorthandAssignmentValueSymbol` | 1,557   |     | `isArrayLikeType`           | 26      |
| `getIndexInfosOfType`               | 1,422   |     |                             |         |

What the replay does not prove:

- **Identical output.** It answered 88,724 queries where TypeScript 5 answered 89,054. One known cause:
  `getExportsOfModule` returns the same names in a different order for 87 of the 391 files, and the
  extractor loops over that list.
- **The cache key.** `consulted-declarations.ts` patches the in-process checker to learn which files it
  read, and the extraction cache is keyed on them. The 7.x checker is in another process and has no
  such hook. This corrects the claim that no API is missing. Story
  `choose-extraction-cache-key-for-ts7-checker` comes first.

Stories: `port-extract-ts-api-file-group-to-ts7-api` for the eight files, and
`port-lint-calls-to-ts7-api`.

#### Speed of the parse-only parity tools

A full parse is usually faster on 7.x, even though each file is a request to another process. Only
scanning tokens is slower. Eleven of the twelve files in `port-parity-parsers-to-ts7-api` moved.
**`scripts/project-references.test.ts` stays on 5.9.3.** It lists imports with `preProcessFile`, a
token scan that 7.x does not have. For its 13,566 files the scan takes 4.6s, and parsing them on 7.x
takes 28s, or 34s in batches (one run each).

`scripts/package-size/consumer-types.ts` moved too and got slower. The part that changed went from 4.0s
to 5.9s (median of three), because it sends about 5,000 declaration files to the compiler process. The
rest of the script runs `tsc`.

`API.transpileModule` panics on a `.d.ts` file in 7.1.1-rc ("Output generation failed"), and a source
file parsed on its own does not carry its parse errors. A one-file program with
`getSyntacticDiagnostics` gives both.

Follow-ups: `port-app-parity-parsers-to-ts7-api` and `port-remaining-parity-parsers-to-ts7-api`.

[ts712]: https://github.com/microsoft/TypeScript/tree/715a8bf8d11b6ffac48be74167ea8caefa09e7a7
[bo-internal]: https://github.com/microsoft/TypeScript/blob/715a8bf8d11b6ffac48be74167ea8caefa09e7a7/packages/typescript/src/api/sync/api.ts#L630-L631
[bo-params]: https://github.com/microsoft/TypeScript/blob/715a8bf8d11b6ffac48be74167ea8caefa09e7a7/tsc/internal/api/proto.go#L1069-L1075
[bo-discard]: https://github.com/microsoft/TypeScript/blob/715a8bf8d11b6ffac48be74167ea8caefa09e7a7/tsc/internal/api/session.go#L2080-L2081
[plugins]: https://github.com/microsoft/TypeScript/blob/715a8bf8d11b6ffac48be74167ea8caefa09e7a7/packages/typescript/src/api/compilerOptions.generated.ts#L91
[api-status]: https://github.com/microsoft/TypeScript/issues/64709
[mapper-schema]: https://github.com/microsoft/TypeScript/blob/715a8bf8d11b6ffac48be74167ea8caefa09e7a7/packages/typescript/schemas/contentmapper.schema.json
[mapper-reserved]: https://github.com/microsoft/TypeScript/blob/715a8bf8d11b6ffac48be74167ea8caefa09e7a7/tsc/internal/contentmapper/contentmapper.go#L79
[mapper-pr]: https://github.com/microsoft/TypeScript/pull/65670
[tse-issue]: https://github.com/typescript-eslint/typescript-eslint/issues/13496
[typedoc-issue]: https://github.com/TypeStrong/typedoc/issues/3098

### Compatibility survey, re-verified 2026-08-25

RFC #59's survey is 13 months stale. Current numbers, from this worktree at
`origin/main`:

| Item                                                         | RFC #59 (2026-07-08)                      | Today (2026-08-25)   |
| ------------------------------------------------------------ | ----------------------------------------- | -------------------- |
| Root project references                                      | 15                                        | **18**               |
| `.ts` files under `packages/` (excl. `node_modules`, `dist`) | ~2,900                                    | **3,472**            |
| `activerecord` non-test src LOC                              | ~170k                                     | **165,308**          |
| Pinned `typescript`                                          | `^5.9.3`                                  | `^5.9.3` (unchanged) |
| Root `tsconfig.json`                                         | composite, Node16, strict, `.d.ts` + maps | **unchanged**        |

Root `tsconfig.json` compiler options are unchanged: `target: ES2022`,
`module`/`moduleResolution: Node16`, `strict`, `declaration`, `declarationMap`,
`sourceMap`, `isolatedModules`, `composite`, `rootDir: "."`, `skipLibCheck`,
`esModuleInterop`, `resolveJsonModule`, `forceConsistentCasingInFileNames`.

Packages declaring a `typescript` dependency: root (`^5.9.3` devDep),
`activerecord` (`>=5.0.0` peer), `trails-tsc` (`^5.0.0`),
`activerecord-cli` (`^5.9.3`), `trailties` (`^5.0.0` + peer meta).

### The spike: TS 7 run over this repo

This is the finding RFC #59 deferred to a Phase 0 that never happened. Method:
`typescript@7.0.2` installed in a scratch directory outside the tree, its
`bin/tsc` invoked by absolute path against the repo's own `tsconfig.json`
graph, with all `dist/` and `*.tsbuildinfo` wiped first. Nothing was committed
and the worktree was restored to a TS 5.9.3 build afterward.

**Result: it works, essentially out of the box.**

- `tsc -b packages/activerecord`: **8.34s, zero diagnostics**, 1,626 `.d.ts`
  emitted (re-measured on a quiet host; 19.9s under load).
- `tsc --build` (full monorepo, 18 projects): **9.73s, exactly two
  diagnostics**, both the same error in the same file:

  ```text
  packages/trailties/src/application.ts(41,12): error TS4094: Property '#private'
    of exported anonymous class type may not be private or protected.
  packages/trailties/src/application.ts(45,12): error TS4094: …
  ```

  Both are `readonly executor = class extends Executor {}` and
  `readonly reloader = class extends Reloader {}` — anonymous class expressions
  whose base classes carry `#private` fields. TS 5.9.3 emits these; TS 7 refuses
  to. Fixable in a handful of lines (name the classes, or annotate the
  properties). Story below.

- **`types: []` did not bite.** RFC #59 flagged TS 7's changed `types` default
  as the likeliest breaking change. Across all 18 projects it produced **zero**
  diagnostics. No package in this repo relies on ambient `@types/*`
  auto-inclusion.

#### Declaration-emit shape diff — far smaller than feared

Method: build the full graph under each compiler, snapshot every `packages/*/
dist/**/*.d.ts`, `diff -rq`, then classify the hunks.

**14 of 3,338 `.d.ts` files differ (0.42%), plus 1 missing** (the TS4094
failure). The differences fall into four benign classes:

| Class                                                      | Files                                                                                                                                     | Example                                                                                                      |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Member **reordering** (alphabetized vs source order)       | `activemodel/validations/helper-methods.d.ts`, `activemodel/validations.d.ts`, `activerecord/relation/{query-methods,spawn-methods}.d.ts` | the 12 `validates*Of` signatures, same text, different order                                                 |
| Accessor **preserved** rather than collapsed to a property | 6 `activesupport/*-adapter.d.ts`                                                                                                          | TS 5: `adapter: string \| null;` → TS 7: `get adapter(): string \| null; set adapter(name: string \| null);` |
| Type **alias preserved** rather than expanded              | `activerecord/test-helpers/fixtures-registry.d.ts`                                                                                        | TS 5: `readonly addOn: () => Promise<void>;` → TS 7: `readonly addOn: typeof bootstrapEncryptionAddOn;`      |
| **JSDoc retained** where TS 5 dropped it                   | `activerecord/ar-config.d.ts`                                                                                                             | TS 7 emits `/** @internal */` into the `.d.ts`                                                               |
| Emit **failed**                                            | `trailties/application.d.ts`                                                                                                              | the TS4094 above                                                                                             |

Full differing set: `activemodel/validations/helper-methods.d.ts`,
`activemodel/validations.d.ts`, `activerecord/ar-config.d.ts`,
`activerecord/relation/query-methods.d.ts`,
`activerecord/relation/spawn-methods.d.ts`,
`activerecord/test-helpers/fixtures-registry.d.ts`,
`activesupport/{async-context,child-process,crypto,fs,os}-adapter.d.ts`,
`activesupport/index.d.ts`, `activesupport/xml-mini.d.ts`,
`trailties/package-manager.d.ts`, and the missing `trailties/application.d.ts`.

None of these is a consumer-visible type-compatibility break. The last class is
worth flagging for a different reason: TS 7 retaining `@internal` in `.d.ts`
interacts with the `@internal` machinery in
`eslint/rails-private-methods.json` and `parity:api:extra`, which reads the
source rather than the emit — so it is a note, not a hazard, but it should be
checked before any flip.

**"Declaration emit differs greatly, intentionally" is not what we measured.**
On this codebase it differs in 0.42% of files, cosmetically. RFC #59's plan to
build a whole sampled-`.d.ts`-diff gate around this risk was sized against a
fear, not a measurement; the real thing is a 15-file allowlist.

## Non-goals

- **Migrating `@blazetrails/trails-tsc` to a TS 7 API.** Impossible today: no
  programmatic `--build`, no LS plugin hosting (both measured, § "What it does
  not close"). It keeps a pinned 5.x. This is **not** on the ground-floor path —
  it publishes only `trails-tsc-views`, serving the roadmap-stage TSE views
  pipeline. (2026-12-30: no longer true. It also publishes the editor plugin that
  `trails new` installs, so it is part of the shipped DX. The two gaps are still
  open. See Open question 1.)
- **Migrating typescript-eslint and typedoc to a TS 7 API.** Both are blocked
  upstream and keep a scoped 6.0.3. Neither is published or under the shipped
  DX. (2026-12-30: the `scripts/` and parity tooling was listed here too, as
  blocked on the missing build API. It no longer needs one, so it has stories
  now: § "Re-check on TypeScript 7.1.2".)
- **Migrating `activerecord-cli`'s build mode off the TS 5.x solution
  builder** (added 2026-09-23, `scope-activerecord-cli-build-mode-ts5-seam`).
  `trails-tsc --build` is `createArSolutionBuilder`
  (`activerecord-cli/src/tsc-wrapper/ar-program.ts`), a delegation to
  `trails-tsc`'s `createTrailsSolutionBuilder` — the same missing
  programmatic `--build` as the first bullet, under the published bin this
  RFC's § "A correction worth surfacing" puts in the shipped DX. It is a third
  permitted, scoped 5.x resolution, bounded to **one seam in one file**:
  `createArSolutionBuilder` carries
  `@noRailsEquivalent CONVERGEABLE port-trails-tsc-to-ts7-api` at its
  declaration, and it adds no new 5.x to the tree, because the 5.x it reaches
  is `trails-tsc`'s own `typescript-5@npm:typescript@5.9.3` dependency (no
  longer a `^5.0.0` peer satisfied by the consumer's bare `typescript`).
  Everything else in `activerecord-cli` moves to the 7.1 API under
  `port-tsc-wrapper-to-ts7-api`, its bare `typescript` dependency is the 7.x
  line, and no 5.x object crosses out of `ar-program.ts`. This is not #59's
  split: it is one build-mode entry point whose 5.x closes with
  `port-trails-tsc-to-ts7-api`, not a package-wide peer.
- **Re-proposing #59's split.** That split was permanent, load-bearing, and sat
  under the shipped DX. This RFC puts the entire shipped DX on TS 7 and leaves a
  5.x dependency only in a package whose blocked feature is not yet a product.
  (2026-12-30: no longer true. The editor plugins and `trails-tsc --build` are
  shipped, and both run on 5.x. Whether that is the split #59 was rejected for is
  the operator's call, in Open question 1.)
- **Measuring or optimising editor / language-service latency.** Deliberately
  postponed: the TSE language-service plugin is not wired into any `tsconfig` or
  editor config in this repo, so there is no editor integration to regress or
  improve yet. Revisit when the views pipeline ships. (2026-12-30: no longer
  true. `trails new` and five example apps list the plugin in `tsconfig.json`.)
- **Building the dual-run diagnostic-parity gate from RFC #59.** The measured
  diagnostic delta is 2 errors in 1 file and the `.d.ts` delta is 14 files. A
  parity harness is disproportionate to a 15-row allowlist; if we migrate, the
  spike script plus a one-shot review is enough.
- **Replacing `trails-tsc`'s solution builder by shelling out to `tsc --build`.**
  Measured as structurally impossible: the build virtualizes source text through
  plugin `readFile` interception, and the `tsc` CLI has no filesystem hook.
- **Flipping the editor Language Service.** Out of scope until 7.1 ships an API
  a plugin can attach to.
- **Adopting TS 7-only language features.** A compiler swap at behavioural
  parity, if it happens at all.

## Alternatives considered

- **Wait for TS 7.1 (2026-11-24) and migrate everything at once.** This was
  this RFC's own recommendation until the user-facing surface was examined.
  Rejected: it leaves three published peer ranges wrong for thirteen more weeks,
  and nothing on the ground-floor path actually needs 7.1 — `parseTs()`, the
  last apparent 7.1 dependency, was reimplemented on 7.0.2 and verified.
- **#59's proposal: flip the build, pin 5.x for the API consumers.** Rejected
  for the reason it was rejected the first time — that split was permanent,
  load-bearing, and sat under the shipped DX. It also inverts the priority: it
  optimises our build while leaving the published contract wrong.
- **Fix only the peer ranges, port nothing.** Narrow `activerecord` to `^5.0.0`
  and admit trails is a TS 5 framework. Honest and nearly free, and it remains
  the fallback if the reviewer rejects the residual 5.x in `trails-tsc`. Not
  preferred: it makes a temporary tooling gap into a stated product limit, when
  three of the four consumers can move today.
- **Rewrite `trails-tsc` to not need the compiler API** — drop the LS plugin,
  shell out to `tsc --build`. Rejected, and now on measured grounds rather than
  as premature: the shell-out is structurally impossible (§ "What it does not
  close"), and the package is off the ground-floor path anyway, so the rewrite
  buys nothing a pinned 5.x does not.
  Costed on 2026-12-30 in § "Re-check on TypeScript 7.1.2", and still rejected.
- **Adopt TS 7 for CI only, keep TS 5.x locally.** Rejected: drift between what
  CI checks and what developers check, for the axis with the smallest payoff.

## Rollout

Target is the **7.1 line**: pin an exact `7.1.0-dev` nightly now, move to 7.1
stable on 2026-11-24. Every story branches from `main` and stands alone.

1. **Clear the two defects the 7.1 build finds.** Both are ours, both are
   narrow, and both are worth fixing regardless of TypeScript version.
   - `fix-yaml-inferred-type-portability` — the `TS2883` at
     `activesupport/src/yaml.ts:23` that silently suppresses `yaml.d.ts` emit
     and cascades into 7 downstream diagnostics.
   - `fix-anonymous-class-declaration-emit` — the `TS4094` pair in
     `trailties/src/application.ts`.

2. **Declare the floor.**
   - `declare-typescript-7-peer-ranges` — the three `typescript` peer ranges,
     plus the supported version in the README.

3. **Move the compiler-API consumers onto the 7.1 API.**
   - `port-tsc-wrapper-to-ts7-api` — the user-facing `trails-tsc` typecheck bin.
   - `port-type-virtualization-to-ts7-api` — `activerecord`'s published subpath.
   - `port-trailties-parsets-to-ts7-api` — on 7.1 this is an import-path change,
     not a port: `transpileModule` is back.

4. **Flip the build.**
   - `flip-build-to-ts7` — pin `typescript` at the 7.1 line;
     `@blazetrails/trails-tsc` keeps an aliased 5.x for `trails-tsc-views`
     and for `activerecord-cli`'s build-mode seam (§ Non-goals).
     The root dev tooling keeps a scoped 5.9.3 alias: typescript-eslint,
     typedoc and `scripts/` (§ "Root-level tooling consumers").
     `account-for-root-ts5-api-consumers` records that decision.

5. **Deferred.**
   - `port-trails-tsc-to-ts7-api` — blocked upstream on two things: a public
     `API#createBuildOrchestrator`, and any way to host a language-service
     plugin that rewrites `.ts` files.
   - `recheck-ts7-api-surface` — done 2026-12-30 on 7.1.2. Neither gap closed.
     It found four consumers that can leave 5.9.3 now:
     `svelte-kit-and-expo-leave-the-ts5-pin`, `port-openapi-plugin-to-ts7-api`,
     `port-parity-parsers-to-ts7-api` and
     `port-parity-checker-programs-to-ts7-api`.
   - `measure-editor-ls-latency` — postponed with the views pipeline.
     (2026-12-30: that reason no longer holds, since `trails new` installs the
     plugin. It stays blocked because TS 7 cannot host the plugin, so there is no
     like-for-like editor to compare.)

## Verification

- **Clean build on the target compiler.** `tsc --build` under the pinned 7.1
  produces **zero** diagnostics across all 18 projects (today: 10, from 2 root
  causes), and `activesupport/dist/yaml.d.ts` exists.
- **The floor is stated correctly.** No published package declares a
  `typescript` peer range admitting a version it cannot work on:
  `pnpm -r exec node -p "require('./package.json').peerDependencies"` shows no
  bare `^5.0.0` outside `@blazetrails/trails-tsc`.
- **The shipped DX runs on TS 7.** In a scratch project with only the 7.1 line
  installed: `trails-tsc --noEmit -p tsconfig.json` succeeds against
  `examples/twitter-clone`, and `parseTs()` from
  `@blazetrails/trailties/template-builder/testing` returns diagnostics
  equivalent to 5.9.3's for valid, syntactically-invalid, and Ruby input.
- **The 5.x residue is contained.** `pnpm why typescript` resolves 5.x only
  under `@blazetrails/trails-tsc` (which `activerecord-cli`'s build-mode seam
  reaches) and the root dev tooling's alias; no batch `tsc --build` on 5.x remains in CI
  or hooks.
- **No unexplained type regression.** The `.d.ts` delta versus the last 5.9.3
  build stays within the 14 files enumerated in § spike, each reviewed — plus
  `yaml.d.ts`, which should newly _appear_.
- **Speed, re-measured the same way.** Cold full-monorepo `tsc --build` lands
  near the 8.47s measured here, with the host load average recorded alongside.

## Open questions

1. **Does one roadmap-stage package keeping a 5.x dependency count as the split
   that was rejected?** This is the reviewer's call and the RFC's main risk.
   _Recommendation:_ it does not — the rejected split sat under the shipped DX,
   this residue sits under an unshipped pipeline. If the reviewer disagrees, the
   fallback is Rollout phase 1 alone (fix the peer ranges), which is correct
   either way. (2026-12-30: the premise has changed. `trails new` now installs the
   editor plugin, so part of the 5.x residue is under the shipped DX. No TS 7 API
   can host it, so this is still the operator's call.)
2. **Should `activerecord`'s `type-virtualization` consume the TS 7 API at all?**
   It is published surface, the API is out-of-process (~99ms spawn, where today's
   parse is in-process), and it is exported under `unstable/` with no semver
   guarantee. _Recommendation:_ decide inside
   `port-type-virtualization-to-ts7-api`; "keep 5.x internally and narrow the
   peer range" is a legitimate outcome that still fixes the floor.
3. **Is pinning a `7.1.0-dev` nightly acceptable in CI and across ~103
   worktrees?** An exact dev version is deterministic, so reproducibility is not
   the issue; being on unreleased software is. _Recommendation:_ yes, given
   pre-release status and a thirteen-week runway to 7.1 stable — but pin an exact
   nightly, never `next`, and treat the move to stable as scheduled work
   (`typescript-7-1-final-pin`). If that is unpalatable, 7.0.2 is the
   fallback at the cost of shimming `transpileModule` and emit.
4. **Does TS 7 retaining `@internal` in `.d.ts` affect our tooling?**
   `parity:api:extra` and `blazetrails/unbacked-internal-needs-receipt` read
   source, not emit, so probably not. _Recommendation:_ confirm during
   `flip-build-to-ts7`; not a blocker.
5. **Are the CI runners hosted or self-hosted?** Only affects the dollar figure
   in § Motivation, which is secondary evidence. _Recommendation:_ confirm before
   quoting it; the runner-hours number stands either way.

## Sources

- **tasks PR #59** — "docs(rfc): migrate to TypeScript 7 (native Go compiler)",
  opened 2026-07-08, closed unmerged 2026-07-22:
  <https://github.com/blazetrailsdev/tasks-legacy/pull/59>
- **Announcing TypeScript 7.0** — devblogs.microsoft.com, published 2026-07-08,
  fetched 2026-08-25:
  <https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/>
- **TypeScript 7.1 Iteration Plan** — microsoft/TypeScript#63703, fetched
  2026-08-25: <https://github.com/microsoft/TypeScript/issues/63703>
- **microsoft/typescript-go** — repo README, fetched 2026-08-25 (repo now
  closed; development moved to `microsoft/TypeScript`):
  <https://github.com/microsoft/typescript-go>
- **npm registry `typescript` metadata** — `npm view typescript version
dist-tags time`, queried 2026-08-25.
- **Shipped `.d.ts` of `typescript@7.0.2` and `typescript@7.1.0-dev.20260825.1`**
  — installed outside the tree and read 2026-08-25.
- **CI job durations** — `gh api` over `blazetrailsdev/trails` workflow
  242258170, 500 `pull_request` runs spanning 2026-08-10 → 2026-08-24, jobs
  resolved for the 170 most recent; sampled 2026-08-25.

[ga]: https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/
[iter]: https://github.com/microsoft/TypeScript/issues/63703

## Changelog

- 2026-08-25: initial RFC. Supersedes the closed
  `0000-typescript-7-native-compiler` (tasks-legacy PR #59, closed 2026-07-22).
  Authored in `blazetrailsdev/tasks-legacy` as PR #76 and moved here when that
  repo was superseded mid-review; content is unchanged by the move, since the
  `rfcs/` layout and story frontmatter are identical across the two systems.

  Every dated claim inherited from #59 was re-verified rather than carried over,
  and three of them did not survive: typecheck is not the CI long pole, the cold
  pre-commit path is not a recurring ~60s cost, and TypeScript 7.0 does ship a
  programmatic API (under `unstable/`) despite the GA post's wording. The
  compiler-API consumer count is four packages, not the two #59 named.

- 2026-09-23: added § "Root-level tooling consumers". The consumer survey
  covered `packages/` only and missed four consumers of the root `typescript`
  pin: typescript-eslint, typedoc, the `scripts/` parity tooling and one
  activesupport test. The first three keep a scoped 5.9.3 alias as dev-only
  tooling, and the test moves to the 7.1 API in the flip. Found while claiming
  `flip-build-to-ts7` (story `account-for-root-ts5-api-consumers`).

- 2026-12-30: added § "Re-check on TypeScript 7.1.2" (story
  `recheck-ts7-api-surface`). Neither `trails-tsc` gap closed. The build
  orchestrator builds virtualized source but is internal, and plugins are still
  unsupported. `createSourceFile` and the diagnostic formatters are public now,
  so the parity tooling is no longer blocked.

- 2026-12-30: added the two speed measurements to § "Re-check on TypeScript
  7.1.2" (stories `port-parity-checker-programs-to-ts7-api` and
  `port-parity-parsers-to-ts7-api`). `extract-ts-api.ts` is worth porting, and
  its cache key is the one part with no 7.x equivalent.
