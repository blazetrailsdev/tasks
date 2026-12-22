---
title: "class-paths --check cold run under 60s: cache walkConstants parses"
status: in-progress
updated: 2026-12-22
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: 2
pr: trails#11726
claim: "2026-12-22T19:09:32Z"
assignee: "class-paths-cold-run-reuses-constant-walk"
blocked-by: null
closed-reason: null
---

## Context

trails#11675 cached `class-paths.ts --check`'s `node` children (`runNode`, `packages/parity/lib/api-compare/class-paths.ts`), so a warm run dropped to about 32-37s locally. A cold run is still about 68-74s on 24 cores (one run was 97s at load average ~30), against the < 60s target of `class-paths-check-warm-run-reuses-results`. A `--cpu-prof` of the warm run puts the remaining main-thread time in TypeScript parsing. `walkConstants` (`packages/parity/lib/api-compare/constant-table.ts:256`) calls `ts.createSourceFile` on every `src` file of every package on every run: about 12s inclusive. `isExported` (`class-paths.ts`) and `baseTablePaths` take a few more seconds.

## Acceptance criteria

- [ ] `walkConstants`'s per-file result (seated names and derived rows) is cached by file content, or the walk runs in parallel, so a run does not re-parse unchanged sources.
- [ ] A cold local `pnpm parity:class-paths:check` runs under 60s on a 24-core machine, measured twice, with identical output.
