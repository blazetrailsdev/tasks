---
title: "Worker, merge and post-merge prompts send findings to the package RFC"
status: draft
updated: 2026-12-14
rfc: "0000-surfaced-deviations-into-package-rfcs"
cluster: filing
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Agent-facing texts still name the old buckets: the spawner constraints in btwebooks `webhook/agent_constraints.go:16`, `skills-post-merge-findings/SKILL.md:76`, and three messages in `~/.btwhooks/messages.json` (`pr_merged` and `cycles_exhausted` for trails, `pr_merged` for trailmap). That last file is operator state on the host, not a repo file. Separately, the sunset prompt (`webhook/spawnloop.go:2217-2219`) only lets a draft move to a different active RFC.

## Acceptance criteria

- [ ] All five texts name the package RFC, in the same words as trails `CLAUDE.md`.
- [ ] The sunset prompt offers the package RFC as a home for a draft no active RFC covers.
- [ ] The btwebooks change is merged and deployed, and the live `messages.json` is reloaded. `grep surfaced-deviations` finds nothing in it.
- [ ] A worker spawned afterwards shows the new text in its prompt.

## Notes

Back up `messages.json` before editing it.
