---
title: "Worker, merge and post-merge prompts send findings to the package RFC"
status: in-progress
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: filing
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11432
claim: "2026-12-14T15:28:55Z"
assignee: "agent-prompts-name-package-rfcs"
blocked-by: null
closed-reason: null
---

## Context

Agent-facing texts still name the old buckets: the spawner constraints in btwebooks `webhook/agent_constraints.go:16`, `skills-post-merge-findings/SKILL.md:76`, the `prompt-agent` skill at `trails/.claude/skills/prompt-agent/run.sh:32`, and three messages in `~/.btwhooks/messages.json` (`pr_merged` and `cycles_exhausted` for trails, `pr_merged` for trailmap). The last two are not tracked in any repo: the skill is gitignored in trails (`.gitignore:34`) and the messages are operator state on the host, so no repo search or PR covers them. Separately, the sunset prompt (`webhook/spawnloop.go:2217-2219`) only lets a draft move to a different active RFC.

## Acceptance criteria

- [ ] All six texts name the package RFC, in the same words as trails `CLAUDE.md`.
- [ ] The sunset prompt offers the package RFC as a home for a draft no active RFC covers.
- [ ] The btwebooks change is merged and deployed, and the live `messages.json` is reloaded. `grep surfaced-deviations` finds nothing in it.
- [ ] A worker spawned by the loop and one spawned by `/prompt-agent` both show the new text.

## Notes

Back up `messages.json` and `run.sh` before editing them.
