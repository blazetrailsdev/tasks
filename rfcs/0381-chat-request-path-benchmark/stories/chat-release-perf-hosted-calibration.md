---
title: "Chat's release checks: calibrate the hosted runner and set a gate"
status: in-progress
updated: 2026-12-22
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 5
pr: trails#11707
claim: "2026-12-22T13:30:54Z"
assignee: "conduit-build-sh-generates-tzinfo-data"
blocked-by: null
closed-reason: null
---

## Context

`release-perf.yml`'s `chat-alloc` job reports chat's allocation and cable differences and gates nothing.
trails#11636 proposed +8% on `alloc_bytes_per_req` from a 2-round A/A (mean −0.33%, ±6% in a round). A
dispatch on 2026-12-22 (run 50943296969, v0.1.0-alpha0.16 against trails#11695) read +10.5% from two runs
of one build at 38.3 and 51.0 MB per request; the old side's two were 38.9 and 41.6 MB. Two rounds
cannot separate a regression from that.

The same run read `memory_bytes_per_socket` +27.6% and +32.6% on the cable pass, the same sign in both
rounds. On the rig a single A/A round swings up to 19%, so it may be real.

## Acceptance criteria

- [ ] The cause of the 38 to 51 MB swing is found (request mix, the Solid Queue worker sharing k6's core, a saturated run at 200 VUs), and the pass is changed so one build repeats within a few percent, or the swing is recorded as the runner's floor
- [ ] An A/A of at least 10 rounds per pass on the hosted runner is recorded in `scripts/bench/chat/README.md`
- [ ] The job's gate and warnings are set from it, and a gate that trips fails the job
- [ ] The cable pass's memory per socket is compared for v0.1.0-alpha0.16 and main on one rig boot; a real rise gets its own story
