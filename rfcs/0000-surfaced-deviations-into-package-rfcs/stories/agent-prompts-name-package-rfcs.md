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

Three agent-facing texts still name the old buckets: the spawner constraints in btwebooks `webhook/agent_constraints.go:16`, `skills-post-merge-findings/SKILL.md:76`, and the `pr_merged` message in `~/.btwhooks/messages.json`. The last is operator state on the host, not a repo file.

## Acceptance criteria

- [ ] All three name the package RFC, in the same words as trails `CLAUDE.md`.
- [ ] The btwebooks change is merged and deployed, and the live `messages.json` is reloaded.
- [ ] A worker spawned afterwards shows the new text in its prompt.

## Notes

Back up `messages.json` before editing it.
