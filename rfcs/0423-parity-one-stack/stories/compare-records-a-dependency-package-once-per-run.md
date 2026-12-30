---
title: "compare-records-a-dependency-package-once-per-run"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12057
claim: "2026-12-30T03:15:28Z"
assignee: "compare-records-a-dependency-package-once-per-run"
blocked-by: null
closed-reason: null
---

## Context

`compareUnder` (`packages/parity/lib/api-compare/compare.ts:4982`) records the methods of
every package a package depends on again for each dependent: the `depKeysOf(pkg)` loop at
`compare.ts:5499` calls `recordTsParams(m, file, "dep", …)` (`compare.ts:5249`) for each of
them, 146 packages over.

A CPU profile of `compare.ts --calls` over the whole tree (trails, 2026-12-29, 24 cores at
load 22):

| Self time        | Function                                                                         |
| ---------------- | -------------------------------------------------------------------------------- |
| 10.8 s of 41.0 s | the anonymous closures of `compare.ts`, 5.6 s of it `recordTsParams`             |
| 5.8 s            | `compareUnder` itself                                                            |
| 5.2 s            | `partitionNegatedCalls` (`enumerable-idioms.ts:593`), called by `recordTsParams` |
| 2.7 s            | garbage collection                                                               |

For `scope === "dep"` only three maps are written: `tsParamsByNameInDeps`, `tsCallsByName`
and `tsNegatedCallsByName`. Each is read for one name at a time, in `effectiveTsCalls`, the
`isDelegatingWrapper` arm and `resolveCalleeSigs`.

A prototype built the three maps once per dependency package and unioned them at the read.
It took `compare.ts --calls` from 41.2 s to 31.9 s wall and from 58.0 s to 41.6 s user (one run
each, same machine load), and every artifact was unchanged but for its timestamp.
Keeping only the partitions in a `WeakMap` did not measure faster.

## Acceptance criteria

- [ ] A dependency package's names are recorded once per `parity api` run, not once per dependent.
- [ ] Every artifact `compare.ts --calls` writes is identical before and after, timestamps aside.
- [ ] The PR states the compare phase's time before and after, from the same machine load.
