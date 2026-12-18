---
title: "class-paths --check: memoize manifest parses and revisions, run packages in parallel"
status: in-progress
updated: 2026-12-18
rfc: "0392-parity-perf-cache-and-scope"
cluster: parity-perf-hot-loops
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11554
claim: "2026-12-18T17:02:48Z"
assignee: "class-paths-residue-check-memoized-and-parallel"
blocked-by: null
closed-reason: null
---

## Context

`pnpm exec tsx packages/parity/lib/api-compare/class-paths.ts --check` took
9m07s locally on 24 cores on 2026-12-18, user time about equal to wall time, and
265s on CI (run 50309740941, bg-gates task at `.github/workflows/ci.yml:2339`),
the second half of the job's critical path.

- `checkConstantResidue` (`class-paths.ts:1583`) runs `constantResidue`,
  `baseTablePaths` and `keptResidue` for each of 78 packages in a serial
  `for ... of` loop, at about 4.4s a package.
- `rubyAnswered` (:1427) and `topLevelRubyConstants` (:1401) each call
  `readJson<Manifest>("rails-api.json")` (`readJson`, :317) per package: a
  fresh read and `JSON.parse` of the 56MB manifest, about 0.9s each. The table
  pass at :586–587 parses `rails-api.json` and `ts-api.json` again.
- `baseTablePaths` (:1350) and `baseRecord` (:1301) call `resolveRevisions`
  (`bump-ledger.ts`) per call, re-running `git rev-parse` and `git merge-base`.

## Acceptance criteria

- [ ] `readJson` memoizes per file name for the life of the process.
- [ ] `resolveRevisions(git, "origin/main")` is resolved once per run.
- [ ] Per-package residue work runs concurrently (bounded, e.g. by
      `os.availableParallelism()`), and the written record is byte-identical to
      the serial run's on the same tree.
- [ ] Full `--check` under 60s locally; the PR body gives before/after wall and
      user time.
