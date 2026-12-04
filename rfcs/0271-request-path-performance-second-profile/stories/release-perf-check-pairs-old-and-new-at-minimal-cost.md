---
title: "Release perf check: paired old-vs-new bench, allocation in CI, CPU on one spot instance"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: harness
packages: ["examples", "scripts"]
deps:
  - rename-twelve-dollar-server-example-to-conduit
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11121
claim: "2026-12-04T21:44:03Z"
assignee: "conduit-sqlite-page-cache-size-measured"
blocked-by: null
closed-reason: null
---

## Context

Perf regressions are currently caught only by the daily request-path bench (`.github/workflows/perf.yml`) and by hand on the AWS rig. We want a low-cost check at release time that compares the candidate with the last release (operator: "keep costs to a minimum", 2026-12-03). Trailmap audit `conduit-perf` has the history and the method.

Findings that shape the design:

- Results from different boots of the rig differ by about 10% in CPU per request (perf db comparisons `boot-variance-main`, `boot-variance-main-3-boots`). Only results paired on one boot can be compared.
- Bytes per request from the alloc pass (`PASS=alloc`, trails#11041) barely moves between runs and barely depends on the hardware. It surfaced most of the RFC 0271 regressions (`_plainDataClone`, the callbacks catch, the serialized-attribute walk).
- The rig has 16 vCPUs (8 physical cores). Today the server is pinned to CPU 0, with `AllowedCPUs=0`.

## Acceptance criteria

- [ ] **Paired mode** in `scripts/bench/conduit/run.sh` (story `rename-twelve-dollar-server-example-to-conduit` lands first): run two builds (old and new) on one host at the same time, each server pinned to its own physical core (never hyperthread siblings), each with its own k6 on separate cores. Swap the core assignment each round. Write a paired difference per metric.
- [ ] **Allocation check on a CI runner, with no rig:** a release-time job runs `scripts/bench/conduit/run.sh` with `PASS=alloc` on the last release and the candidate at a modest load. It fails when bytes per request grows by more than the calibrated threshold.
- [ ] **Rig check for CPU and latency:** one spot instance, three paired rounds, about 20 minutes. It flags CPU per request above the calibrated threshold, with p95/p99 as warnings only. The instance is stopped when the run ends, including on failure.
- [ ] **A/A calibration, done once:** about 10 paired rounds of the same build, on the rig and on CI. Record the noise floor of each metric and set the thresholds from it, in the PR body and as perf-db comparisons.
- [ ] Release runs go into the perf db, tagged with the release version.
- [ ] Look at whether the daily `perf.yml` run uses spot instances and stops them afterwards, and whether daily can drop to weekly. Report the cost before and after.
- [ ] Never commit AWS account, instance or security-group ids, or IPs. The repo is public.

## Verification

Run it once against the current release and main. Post the paired differences and the cost of that run.
