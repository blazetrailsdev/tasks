---
title: "release-perf: conduit's allocation gate cannot fail (no pipefail)"
status: blocked
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator decision: its first acceptance criterion needs the operator's agreement, because RFC 0381 (ruling of 2026-12-20) leaves conduit's release job and gate unchanged. Still live on origin/main 13bdaa042d, and it has hidden a real breach: v0.1.0-alpha0.15 recorded alloc_bytes_per_req +7.56% (limit 3%) in perf/release-paired.jsonl, and run 50417672107's alloc job was green."
closed-reason: null
---

## Context

`.github/workflows/release-perf.yml`'s `alloc` job runs
`node new/scripts/bench/paired.mjs perf-out | tee perf-out/paired.json` with no `shell:`. GitHub runs
that as `/usr/bin/bash -e {0}`, without `pipefail` (run 50685692789's log shows it), so the step takes
`tee`'s status. `paired.mjs` exits 1 above +3% allocated bytes per request, and the job stays green:
conduit's release gate has never been able to fail. RFC 0381 leaves conduit's job unchanged, so the
chat PR did not touch it; the chat job sets `shell: bash`, which turns `pipefail` on.

## Acceptance criteria

- [x] The operator has agreed to the change, since it alters what conduit's release job reports
- [ ] The step fails when `paired.mjs` exits non-zero, shown by a dispatch with `MAX_ALLOC_PCT` set below zero
- [ ] `perf/release-paired.jsonl` is read for past releases whose `failed` list is not empty, and the finding is recorded

## Ruling (operator, 2027-01-01)

Yes: conduit's release job may change so that its allocation gate can fail. This allows that change despite RFC 0381's ruling of 2026-12-20, and nothing else in the job but what `conduit-release-perf-artifact-omits-feed-db` covers.
