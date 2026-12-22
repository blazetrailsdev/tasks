---
title: "Chat bench: the first trails and Rails figures, with a story for each hot spot"
status: in-progress
updated: 2026-12-22
rfc: "0381-chat-request-path-benchmark"
cluster: baseline
packages: [examples, scripts]
deps: [chat-bench-paired-rig-and-calibration]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11695
claim: "2026-12-21T23:04:34Z"
assignee: "chat-bench-daily-and-release-workflows"
blocked-by: null
closed-reason: null
---

## Context

RFC 0271 began from one profile of conduit, split into a story per site over 1%
of busy CPU. Chat needs the same starting point. View rendering, fragment caching
and cable delivery have never been profiled on the request path.

## Acceptance criteria

- [ ] Plain and cable passes of trails `main` and the Rails baseline on one boot, two each, are recorded in this RFC's Changelog
- [ ] A CPU profile and an allocation profile of trails are summarized by package and by top function
- [ ] Each framework site over 1% of busy CPU has a story, or is named with its Rails counterpart and the reason it stays
- [ ] A follow-up RFC holds those stories and proposes chat's performance targets
