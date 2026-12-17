---
title: "Condense the always-loaded sections of root CLAUDE.md"
status: in-progress
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: claude-md-slim
packages: [scripts]
deps:
  [
    claude-md-move-porting-mechanism-sections,
    claude-md-move-scope-and-runtime-sections,
    claude-md-one-comment-rule,
    claude-md-drop-ruling-provenance,
  ]
deps-rfc: []
est-loc: null
priority: null
pr: trails#11534
claim: "2026-12-17T18:40:01Z"
assignee: "claude-md-condense-always-loaded-sections"
blocked-by: null
---

## Context

After the moves, the always-loaded sections remain at `7ab5d2a92d` sizes: Fidelity is the job (2,719 words, about 1,540 of them the Ruby idiom tables), Working in this repo (1,540, including Task state vs. task prose), Conventions (671) and Before you open the PR (812). The RFC targets 4,000 words or fewer for the whole file.

## Acceptance criteria

- [ ] Fidelity is the job: the idiom tables are kept, and the surrounding prose is cut to about 500 words.
- [ ] Working in this repo and Conventions become one Workflow list (about 700 words), with the Task-state table kept.
- [ ] Before you open the PR is one line per step, each linking its contract in `docs/parity-gates.md` (about 250 words).
- [ ] Every rule present before is still present, by a checklist in the PR body mapping each old bullet to its new line. Rewording is allowed; dropping a rule is not.
- [ ] `wc -w CLAUDE.md` ≤ 4,000.

## Notes

Docs only. The operator reviews the wording.
