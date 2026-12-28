---
title: "Benchmark two commits by turns on one AWS instance and fail on a slowdown"
status: done
updated: 2026-12-28
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["sidekiq"]
deps: ["sidekiq-load-benchmark"]
deps-rfc: []
est-loc: 300
priority: null
pr: sidekiq#8
claim: "2026-12-28T14:51:06Z"
assignee: "sidekiq-bench-pairs-two-commits-on-aws"
blocked-by: null
closed-reason: null
---

## Problem

`pnpm bench` records one commit per run. Two runs are only comparable when they come from one quiet
machine and one boot: the trails rig notes put the same build 10 to 20% apart between boots. So the
history cannot say whether a commit made the port slower.

On 2026-12-28 the port was measured against itself on a fresh c7i.4xlarge (ef8d292, 7 rounds of
50,000 jobs). CPU per job differed by 0.0 and 0.8% between the sides, and every run median of the
boot was within 2% (48.4 to 49.2 µs).

## Work

- `pnpm bench pair <checkout>` runs another built checkout and this one by turns, records the run,
  and exits 1 when CPU per job rose by more than 3% (`MAX_CPU_PCT`).
- `bench/rig.sh` takes `OLD_REF` and `NEW_REF`, creates a temporary EC2 instance as trails'
  `scripts/bench/rig.sh` does, runs the pair, copies the results back and deletes everything it made.
- `bench/README.md` says how to run it, and that jobs/s moves in steps, because `sidekiqload` polls
  the queue every 0.2 s as upstream does. CPU per job is the only gate.

## Acceptance

- An A/A pair passes on the rig, and a planted slowdown above the limit fails.
- Nothing tagged with the run is left in AWS after a pass or a failure.
