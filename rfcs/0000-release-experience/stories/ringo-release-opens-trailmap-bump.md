---
title: "After publish, ringo moves trailmap's bump PR from the rc to the release"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: ringo-runner
packages: [scripts]
deps: [trailmap-pr-opens-with-the-release-pr]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

trailmap's CLAUDE.md: a bump is its own PR, versions only, plus a regenerated `tmp/openapi.json` checked by `scripts/openapi-schema-loss.mjs`. alpha0.11's bump was done by hand.

## Acceptance criteria

- On Publish ok, ringo re-pins the bump PR (opened by `trailmap-pr-opens-with-the-release-pr`) from the rc to the release version, re-runs the OpenAPI regen, and marks it ready.
- A schema loss stops the bump and reports it, rather than committing it.
- Red CI spawns an agent on the bump PR; the agent's instructions say framework bugs are fixed in trails.
- The run page shows the bump PR as the last step.
