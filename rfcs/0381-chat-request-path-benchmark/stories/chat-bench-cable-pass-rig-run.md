---
title: "chat-bench-cable-pass-rig-run"
status: in-progress
updated: 2026-12-20
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11636
claim: "2026-12-20T20:50:50Z"
assignee: "chat-bench-cable-pass-rig-run"
blocked-by: null
closed-reason: null
---

## Context

trails#11613 added `PASS=cable` to scripts/bench/chat/run.sh (client scripts/bench/chat/cable.mjs).
It was run only for `APP=trails`, on a machine without passwordless sudo, so the systemd units
never ran: `cpu_us_per_delivery` and `memory_bytes_per_socket` (read from the web unit's cgroup
`cpu.stat` / `memory.current`) came out null. `APP=rails PASS=cable` was never run, so
scripts/bench/chat/rails/create-signed-stream-names.rb, the `runner` subcommand in
scripts/bench/chat/rails/start.sh and the `polling_interval` read from Campfire's config/cable.yml
are unverified.

## Acceptance criteria

- [ ] `PASS=cable` runs with systemd units on the bench rig for `APP=trails` and `APP=rails`, both passing
- [ ] Both records have non-null `cpu_us_per_delivery`, `memory_bytes_per_socket` and `cable_polling_interval_ms`
- [ ] scripts/bench/chat/README.md gives both apps' cable results and the saturation point measured on the rig
