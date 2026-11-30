---
title: "The tmp_restart plugin: a rolling restart on touching tmp/restart.txt"
status: in-progress
updated: 2026-11-30
rfc: "0251-clustered-serving"
cluster: plugins
packages: [rackup]
deps: [puma-config-dsl-and-generator]
deps-rfc: []
est-loc: 100
priority: null
pr: trails#10930
claim: "2026-11-30T01:58:35Z"
assignee: "cluster-restart-reboots-like-puma-exec"
blocked-by: null
closed-reason: null
---

## Context

`plugin :tmp_restart` (`puma.rb.tt:34`).

## Acceptance criteria

- [ ] With the plugin on, touching `tmp/restart.txt` triggers a rolling restart.
