---
title: "chat-plain-pass-counts-timed-out-requests"
status: done
updated: 2026-12-23
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11763
claim: "2026-12-23T11:44:32Z"
assignee: "chat-plain-pass-counts-timed-out-requests"
blocked-by: null
closed-reason: null
---

## Context

`scripts/bench/chat/run.sh`'s plain and cpu passes default to `VUS=200` for `DURATION`, and the mix in
`examples/chat/test/performance/http.js` draws its requests at random. trails#11707 found that at 200
users one web core is saturated: up to 88 of about 500 requests hit k6's 60 s timeout and still count in
`http_reqs`, which every per-request figure is divided by (`scripts/bench/summarize.mjs`). It fixed the
alloc pass alone, with a seeded mix of fixed length at 2 users (`ITERATIONS`, `SEED`).

The plain pass therefore still reports CPU per request that falls as timeouts rise, and
`scripts/bench/chat/README.md` records `cpu_us_per_req` swinging −5.5 to +9.5% in an A/A round at 25 users.

## Acceptance criteria

- [ ] The plain and cpu passes run the seeded, fixed-length mix at a user count with no k6 timeouts, or the README states why one of them should not
- [ ] An A/A on the rig is recorded, and `MAX_CPU_PCT` for chat in `scripts/bench/paired.mjs` is set from it
