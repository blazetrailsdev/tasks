---
title: "Move the porting-mechanism sections out of root CLAUDE.md"
status: in-progress
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: claude-md-slim
packages: [scripts]
deps: [claude-md-drop-tombstones]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11517
claim: "2026-12-17T00:24:40Z"
assignee: "claude-md-move-porting-mechanism-sections"
blocked-by: null
---

## Context

These root `CLAUDE.md` sections each describe one porting mechanism. They are cited from code at the point of use and are rarely needed in a given session (trailmap audit `claude-md`). Word counts at `7ab5d2a92d`: Module mixins (1,303), A module's `initialize` is inlined (1,263), Call-time constant resolution (1,189), A dispatch by name is spelled directly (817), Ruby Strings are JS string primitives (735), Ruby protocol methods (604), Override arity (569), Every promise has an owner (561), Method visibility is compile-time only (552), Generated attribute readers are properties, A `?` or `_` in a name, `singleton_class`, `inherited` is deferred, A revived object, A class and a method of one name, A private generator, A thread-local block stack.

## Acceptance criteria

- [ ] Each section moves verbatim to `docs/porting/<topic>.md`, or to the package `CLAUDE.md` when every citation of it is in that one package (RFC § Design, Part 1, step 4).
- [ ] Every citation is rewritten, and `claude-md-citation-guard` is green.
- [ ] Root `CLAUDE.md` gets one Index line per moved section, linking it.

## Notes

The docs move is exempt from the LOC ceiling; the citation rewrites are not. Split by section if needed.
