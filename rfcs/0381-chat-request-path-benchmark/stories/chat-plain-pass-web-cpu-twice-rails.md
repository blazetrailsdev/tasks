---
title: "chat-plain-pass-web-cpu-twice-rails"
status: closed
updated: 2026-12-22
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Delivered by trails#11695 (c1b41cb0f0): the rig CPU profile is in RFC 0381's Changelog, scripts/bench/chat/README.md records trails/Rails web CPU per request at VUS=25 and VUS=2 (169 vs 79 ms), and RFC 0404 holds a story per framework site over 1% with a target for the ratio. The k6 mix has no think time, so one web core is saturated at any user count; the 2-VU round shows the ratio is not queueing."
---

## Context

On the bench rig (c7i.4xlarge, systemd units, trails#11636), one paired round of
scripts/bench/chat/run.sh `PASS=plain` at 200 VUs, trails against Campfire on the
Solid stack (`APP=rails`, Ruby 3.4.13 YJIT, Rails 8.1.4.1):

|                            | trails | Rails  |
| -------------------------- | ------ | ------ |
| web CPU per request        | 121 ms | 60 ms  |
| requests per second        | 6.8    | 12.6   |
| job-worker CPU per request | 423 ms | 607 ms |

Both sides were saturated at 200 VUs (p95 22 to 60 s), so the ratio is rough, but
it is far outside the A/A noise. The cable pass shows the opposite: trails
saturates later than Rails.

## Acceptance criteria

- [ ] A `PASS=cpu` profile of examples/chat on the rig, at a load neither side saturates, names where trails' web CPU per request goes
- [ ] The causes are filed as stories against the packages they are in, each with its measured share
- [ ] scripts/bench/chat/README.md records the trails/Rails web CPU per request at that load
