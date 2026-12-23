---
title: "chat-release-perf-artifact-omits-worker-log"
status: done
updated: 2026-12-23
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#11763
claim: "2026-12-23T11:44:32Z"
assignee: "chat-plain-pass-counts-timed-out-requests"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/release-perf.yml`'s `chat-alloc` job uploads all of `perf-out`. Each alloc run holds a
`jobs.log` of about 470 MB, the Solid Queue worker's info-level log, so the artifact unpacks to 3.7 to
4.8 GB and is about 270 to 350 MB compressed (runs 50943296969 and 50954017746). The `record` job downloads it to read
only `record.json` and `paired.json`. Conduit's artifact is about 373 MB (run 51086935988); its contents
were not examined.

## Acceptance criteria

- [ ] `chat-alloc` uploads the records, reports, profiles and k6 logs without the full `jobs.log` (dropped, truncated to its tail, or compressed on failure only)
- [ ] A failed run still uploads enough of the worker's log to diagnose it
- [ ] The `record` job still finds every `record.json` and `paired.json`
