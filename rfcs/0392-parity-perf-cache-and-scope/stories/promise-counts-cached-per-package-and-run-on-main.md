---
title: "promise-counts-cached-per-package-and-run-on-main"
status: done
updated: 2026-12-24
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11795
claim: "2026-12-24T12:23:30Z"
assignee: "parity-perf-measure-after-11780"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/promise-count.ts` `measure` lints each package in a fresh child process and keeps no result between runs. Its comment gives the reason for the child: the TypeScript programs a typed lint builds outlive their ESLint instance, so one process over every package exhausts the 10 GB heap. A run that measures every package therefore costs 971–1,467s in the `rest` shard (sampled 2026-12-23).

`packages/parity/lib/eslint-cache.ts` already builds a content key for type-aware gates from the rule and config sources, the linted files, and the sources of every `@blazetrails/*` package a linted package depends on. CI carries `PARITY_CACHE_DIR` between runs with `actions/cache`, in the Rails comparison job only.

Coverage gap: the `promise-counts` lane in `scripts/ci/plan.mjs` runs only on PRs (`c.pr`), and `--changed` measures only the packages holding a changed file. When a function in package A starts returning a promise, new findings in a dependent package B go uncounted until something re-measures B.

## Acceptance criteria

- [ ] Each package's counts are cached under a content key covering its files, its transitive `@blazetrails/*` dependencies' sources, tsconfigs, the lockfile, the ESLint config and the promise rule sources. A test shows that a change to a dependency's source misses the cache.
- [ ] The gate runs on push to `main` over every package, and a package above its mark fails there. The cache is saved only on `main` and restored by prefix on PRs; the PR reports its size.
- [ ] Cached and cold runs on the same tree report the same counts.
- [ ] With a warm cache, a PR run that re-measures one package and reads the rest from cache keeps every promise shard under 180s.
- [ ] Linting 5–10 small packages per child process is measured against one per process for wall time and peak memory on a CI runner. It is adopted only if it is faster and stays inside the heap; the PR records the numbers either way.
