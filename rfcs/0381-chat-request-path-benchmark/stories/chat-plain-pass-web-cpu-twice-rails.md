---
title: "chat-plain-pass-web-cpu-twice-rails"
status: draft
updated: 2026-12-21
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
closed-reason: null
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
