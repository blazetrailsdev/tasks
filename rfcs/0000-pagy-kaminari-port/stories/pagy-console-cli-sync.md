---
title: "Port Pagy::Console, the pagy CLI and the sync task"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: pg-tooling
packages: ["pagy", "trailties"]
deps: ["pagy-offset"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `modules/console.rb` for `trails console`, `cli.rb` as `trails pagy` (demo-app serving out, §5), `tasks/sync.rb` as a trails task.

## Acceptance criteria

- `console_test` (8), `console_examples_test` (1), `cli_test` (13), `sync_test` (2) pass, demo-app arms `PERMANENT-SKIP:`.
