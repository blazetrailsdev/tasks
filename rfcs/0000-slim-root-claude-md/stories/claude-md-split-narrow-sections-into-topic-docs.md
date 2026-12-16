---
title: "Move narrow CLAUDE.md sections into topic docs"
status: ready
updated: 2026-12-16
rfc: "0000-slim-root-claude-md"
cluster: claude-md-slim
packages: []
deps: [claude-md-citations-resolve-guard-and-drop-tombstones]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

About 8,000 words of root `CLAUDE.md` are single-mechanism rulings cited in 0-15 of 250 sessions (Runtime facts, Vite/importmap, A Ruby module is a JS object, Call-time constant resolution, Ruby protocol methods, Method visibility, Ruby Strings, Generated attribute readers, Override arity, pattern matching, core-ext, on_load, racc, RubyGems, API-doc, Trilogy, orm_adapter, private generator). See RFC Design §4-5.

## Acceptance criteria

- [ ] Each listed section moves verbatim to `docs/porting/<topic>.md` or its package `CLAUDE.md`; citations rewritten and the guard green.
- [ ] Root `CLAUDE.md` follows the RFC target shape, with an Index of one link per topic doc.
- [ ] `wc -w CLAUDE.md` <= 4000.
