---
title: "State one comment rule in CLAUDE.md"
status: ready
updated: 2026-12-16
rfc: "0000-slim-root-claude-md"
cluster: claude-md-slim
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`CLAUDE.md:58` mentions `no-freeform-comments` only at the end of a sentence about receipts; `:472` ("Only add comments for non-obvious context") invites the comments the rule rejects. 84/250 sessions hit the rule, about 6.5h in all (trailmap audit `claude-md`).

## Acceptance criteria

- [ ] `:472` is replaced by one bullet: no prose comments; a comment is a receipt tag (`PERMANENT` / `CONVERGEABLE <id>`) or a listed JSDoc tag, as `eslint/no-freeform-comments` enforces.
- [ ] The bullet matches what the rule actually allows (read the rule source before writing it).
