---
title: "Re-bench trails against Rails after the second-profile fixes land"
status: blocked
updated: 2026-12-07
rfc: "0271-request-path-performance-second-profile"
cluster: harness
packages: [examples]
deps:
  [
    sqlite3-statement-metadata-reads-columns-once,
    sqlite3-prepare-and-bind-scan-sql-once,
    plain-data-clone-without-per-key-descriptors,
    serialized-attribute-load-skips-models-without-async-coders,
    twelve-dollar-profile-passes-and-analysis-are-checked-in,
  ]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11232
claim: "2026-12-07T16:16:07Z"
assignee: "rebench-after-second-profile-fixes"
blocked-by: "awaiting the --trace-gc and one-boot f8fb864232 rig pass (0e8c999018)"
closed-reason: null
---

## Context

The RFC's Verification section sets two targets on one rig: 1,270 µs of CPU per
request or less, and 250 KB allocated per request or less. This story runs the
harness once its dependencies have landed and records the result.

## Acceptance criteria

- [ ] Plain passes for the Rails submission, trails main and trails
      `f8fb864232`, two each, on one rig, with the checked-in scripts.
- [ ] One CPU pass and one allocation pass of trails main.
- [ ] The results table and each landed story's site share, before and after,
      are added to the RFC's Changelog and the example's README.
- [ ] A hot spot over 1% of busy CPU with no story is filed in this RFC.
- [ ] Per-scavenge heap growth at 4,000 users (`--trace-gc`) and p99 against
      Rails on the same boot, after
      `request-graph-outlives-a-scavenge-interval` lands, are recorded (moved
      here from that story, which runs without the rig).

## Results

Per-scavenge heap growth (trails#11247): `v8.GCProfiler` in the serving
process, old-space promotion per scavenge over the measured run, c7i.4xlarge
on-demand, one paired round, 2026-12-07. `--trace-gc` cannot measure it:
`AppLoader.execApp` re-executes `bin/trails` without node's flags.

| users | side         | promotion per scavenge | promoted per request | p99 ms |
| ----- | ------------ | ---------------------- | -------------------- | ------ |
| 4,000 | main         | 1.37 MB                | 12.3 KB              | 64.0   |
| 4,000 | trails#11247 | 1.37 MB                | 12.3 KB              | 65.9   |
| 600   | main         | 1.28 MB                | 12.1 KB              | 5.9    |
| 600   | trails#11247 | 1.28 MB                | 12.2 KB              | 5.8    |
