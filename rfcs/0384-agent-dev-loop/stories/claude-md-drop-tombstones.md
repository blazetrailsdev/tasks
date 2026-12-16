---
title: "Delete the Moved-to tombstones from root CLAUDE.md"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: claude-md-slim
packages: [scripts]
deps: [claude-md-citation-guard]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11511
claim: "2026-12-16T20:37:59Z"
assignee: "claude-md-drop-tombstones"
blocked-by: null
---

## Context

33 root `CLAUDE.md` sections are "Moved to" / "Ratified in" pointers. Some still carry a rule after the pointer: the action-naming, Trilogy, `ActiveRecord::Promise`, application-loader and system-testing sections each have a one-line rule or scoping note. Code citations to these headings are counted in `claude-md-citation-guard`.

## Acceptance criteria

- [ ] For each pointer section, any rule text after the pointer is confirmed present in the target file, or moved there, before the section is deleted.
- [ ] All 33 sections and the top-of-file promise that their headings are kept are removed.
- [ ] Every citation of a removed heading is rewritten to name the file it now lives in, and `claude-md-citation-guard` is green.

## Notes

Most of the diff is one-line citation rewrites in code files, which count toward the LOC ceiling. If it goes over, split the rewrites by package.
