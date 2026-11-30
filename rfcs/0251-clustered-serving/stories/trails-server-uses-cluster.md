---
title: "trails server reads config/puma.ts and starts the cluster primary"
status: in-progress
updated: 2026-11-30
rfc: "0251-clustered-serving"
cluster: cluster
packages: [trailties]
deps: [puma-config-dsl-and-generator]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#10930
claim: "2026-11-30T01:58:35Z"
assignee: "cluster-restart-reboots-like-puma-exec"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/commands/server.ts:134,167,192` keep Rails' Puma checks
(`vendor/rails/v8.0.2/railties/lib/rails/commands/server/server_command.rb:87-100`).

## Acceptance criteria

- [ ] `trails server` loads `config/puma.ts` when present and starts the primary.
- [ ] The RFC's Verification checks pass against a generated app.
