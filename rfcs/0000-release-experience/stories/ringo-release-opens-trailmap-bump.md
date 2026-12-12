---
title: "After publish, ringo opens trailmap's bump PR"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: ringo-runner
packages: []
deps: [ringo-release-red-checks-spawn-an-agent]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap's CLAUDE.md: a bump is its own PR, versions only, plus a regenerated `tmp/openapi.json` checked by `scripts/openapi-schema-loss.mjs`. alpha0.11's bump was done by hand.

## Acceptance criteria

- On Publish ok, ringo opens a draft PR in trailmap setting every `@blazetrails/*` to the new version, with `pnpm install` and the OpenAPI regen.
- A schema loss stops the bump and reports it, rather than committing it.
- Red CI spawns an agent on the bump PR; the agent's instructions say framework bugs are fixed in trails.
- The run page shows the bump PR as the last step.
