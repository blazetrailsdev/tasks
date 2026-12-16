---
title: "Drop ruling provenance from root CLAUDE.md"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: claude-md-slim
packages: [scripts]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

44 lines of the root `CLAUDE.md` record provenance rather than instruction: "Ruled by the operator on <date>" (32 times), "(trails#N)", "operator decision" and similar.

## Acceptance criteria

- [ ] `grep -nE "Ruled by|ruled by the operator|operator ruling" CLAUDE.md` is empty.
- [ ] A date or PR worth keeping moves to `docs/claude-md-decision-history.md`, under the section it belongs to.
- [ ] No rule's instruction changes.

## Notes

Docs only, so it is exempt from the LOC ceiling.
