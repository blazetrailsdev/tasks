---
title: "Drop ruling provenance from root CLAUDE.md"
status: ready
updated: 2026-12-16
rfc: "0000-agent-dev-loop"
cluster: claude-md-slim
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

44 lines of the root `CLAUDE.md` are provenance ("Ruled by the operator on <date>", "(trails#N)", "operator decision"); they carry no instruction.

## Acceptance criteria

- [ ] `grep -nE "Ruled by|ruled by the operator|operator ruling" CLAUDE.md` is empty.
- [ ] Any date or PR worth keeping is moved to `docs/claude-md-decision-history.md` under the section it belongs to.
- [ ] No rule text changes meaning.
