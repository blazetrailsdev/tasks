---
title: "Vitest: transforms persist on disk between runs"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: test-startup
packages: [scripts]
deps: [toolchain-moves-to-vitest-5-and-vite-8]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11772
claim: "2026-12-23T21:59:24Z"
assignee: "parity-comparison-stack-runs-as-one-command"
blocked-by: null
---

## Context

Vitest 3 keeps no transforms between runs. A second run of the same chunky-png file spent 14.7s in transform, against 18.4s for the first. trailties isolation children that run on source pay this again for every test. Current Vitest has a `fsModuleCache` option that stores transform results on disk, so that a repeated run skips them. The upgrade is `toolchain-moves-to-vitest-5-and-vite-8` (RFC 0284).

## Acceptance criteria

- [ ] `fsModuleCache` is on for local runs, and the PR body has the first and second run of a one-file test in `other`, `runtime`, `activerecord` and `trailties`.
- [ ] A changed source file, alias or plugin (`autoloadPlugin` included) is never served from an old entry. A test or a recorded manual check covers each.
- [ ] Adding or deleting a file that changes how an unchanged import resolves gives the same result as a run without the cache, or the limit is documented beside the option.
- [ ] The PR states the size the cache reaches and what bounds it.
