---
title: "Chat bench: measure the cable pass by socket count on Redis"
status: in-progress
updated: 2026-12-29
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12041
claim: "2026-12-29T21:46:34Z"
assignee: "chat-cable-delivery-slower-than-rails-on-redis"
blocked-by: null
closed-reason: null
---

## Context

`scripts/bench/chat/README.md`, "The cable pass", has a table by socket count (100, 300, 600, 900) and a **Saturation** paragraph, both of 2026-12-20 on Solid Cable. trails#12029 labelled them so and did not measure them again. Chat and Campfire now run Action Cable on Redis, which pushes each broadcast where Solid Cable polled, so the saturation points may have moved. The default of 100 sockets rests on them: it is meant to stay below both.

## Acceptance criteria

- [ ] `rails:trails` cable rounds at 100, 300, 600 and 900 sockets on one rig boot, both sides on Redis, replace the table
- [ ] The saturation paragraph is rewritten from them, or says neither app saturated at the counts tried
- [ ] The default `SOCKETS` is confirmed to be below both saturation points, or changed

## Notes

`BENCH_ENV=SOCKETS=600` sets the count for one `rig.sh` run, so several counts on one boot need a small change to `rig.sh` or a loop. A cable round at 100 sockets takes about 40 seconds and setup about 10 minutes. The rig costs AWS money: get the operator's go-ahead before the run.
