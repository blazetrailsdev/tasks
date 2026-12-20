---
title: "Chat bench: the Action Cable fan-out pass"
status: in-progress
updated: 2026-12-20
rfc: "0381-chat-request-path-benchmark"
cluster: workload
packages: [examples, scripts]
deps: [chat-bench-http-harness]
deps-rfc: []
est-loc: 400
priority: 1
pr: trails#11613
claim: "2026-12-20T04:50:49Z"
assignee: "chat-bench-cable-pass"
blocked-by: null
closed-reason: null
---

## Context

Campfire's `test/performance/chatter.js` opens sockets, subscribes each to
`PresenceChannel`, `UnreadRoomsChannel`, `HeartbeatChannel` and three Turbo
streams, then posts 100 messages to room 1. trails#11410 ports it; with 60
clients it confirmed 360 subscriptions and 6,000 deliveries. It logs lines and
measures nothing.

## Acceptance criteria

- [ ] `PASS=cable` opens a configurable number of sockets, waits until every subscription is confirmed, then posts at a fixed rate
- [ ] The record has p50, p95 and p99 delivery latency (post sent to append received), expected and received deliveries, CPU per delivery, and memory per open socket
- [ ] A run with a missing delivery or a refused subscription fails
- [ ] Solid Cable's polling interval is recorded, and the report states the latency it adds
- [ ] The signed stream names are generated for the run's secret, not copied from upstream's script
- [ ] The socket count at which the pinned core saturates is documented, and the default stays below it

## Notes

`chatter.js` itself stays as ported in `examples/chat/test/performance/`; the bench script is separate.
