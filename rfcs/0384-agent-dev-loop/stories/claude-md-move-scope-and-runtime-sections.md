---
title: "Move the out-of-scope and runtime-fact sections out of root CLAUDE.md"
status: in-progress
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: claude-md-slim
packages: [scripts]
deps: [claude-md-drop-tombstones]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11517
claim: "2026-12-17T00:24:40Z"
assignee: "claude-md-move-porting-mechanism-sections"
blocked-by: null
---

## Context

These sections record a scoping decision or a platform limit that a session rarely needs: Runtime facts Node does not expose (905 words), importmap-rails and propshaft are out of scope (848), racc's grammar compiler, RubyGems, Rails API-doc tooling, Ruby pattern matching, Core extensions are not installed, A framework's load hooks, orm_adapter, and any pointer section the tombstone story turned into real content.

## Acceptance criteria

- [ ] The sections move verbatim to `docs/porting/out-of-scope.md` and `docs/porting/runtime-facts.md`, or to a package `CLAUDE.md` (same rule as `claude-md-move-porting-mechanism-sections`).
- [ ] Citations are rewritten, the guard is green, and each section gets an Index line.
