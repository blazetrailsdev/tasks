---
title: "Merge and deploy ringo's screen command and /spawn retirement"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trailmap#233
claim: "2026-12-02T04:26:27Z"
assignee: "deploy-ringo-pr-trust-grant"
blocked-by: null
closed-reason: null
---

## Context

Two ringo changes are committed on the btwebooks branch
`ringo-screen-command-and-spawn-retire` (worktree
`.claude/worktrees/screen-command-spawn-retire`), not merged and not deployed
— btwebooks has no PR flow, and a push to its only remote deploys ringo:

- `300b121` — `GET /pane/<n>/screen` reports `command` (tmux
  `#{pane_current_command}`), folded into the hash, with a test
  (`ringo-screen-reports-pane-command`).
- `7230c97` — the public `/spawn` is removed and the internal one refuses a
  request with no start script, with a test and the caller audit in the
  commit message (`ringo-bare-spawn-audit-and-retire`).

`go test ./...` passes on the branch.

## Acceptance criteria

- The branch is merged to btwebooks main and ringo deployed.
- `GET /pane/<n>/screen` on the deployed ringo carries `command`, and
  trailmap's End pane quits a pane on it (trailmap#207 reads it already).
- `POST /spawn` on the public origin is the dashboard's 404, and
  trails' `/prompt-agent` still spawns through `:8081/spawn`.
- `vendor/ringo/PIN` bumped in its own PR if the vendored snapshot covers
  either file.
