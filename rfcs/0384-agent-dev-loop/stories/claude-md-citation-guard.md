---
title: "Guard test: every markdown-section citation resolves"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: claude-md-slim
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

Code cites `CLAUDE.md` sections by heading text: `CLAUDE.md, "Section"`, `CLAUDE.md § "Section"` (for example `eslint/thor-command-registration.mjs`), and `packages/<pkg>/CLAUDE.md, "Section"`. At `7ab5d2a92d`, `git grep -oE 'CLAUDE\.md,? ?(§ ?)?"[^"]+"'` finds 827 matches repo-wide, 757 of them under `packages/`, `scripts/` and `eslint*`. The 33 "Moved to" sections in the root file exist only so that those citations still resolve. Nothing checks them.

## Acceptance criteria

- [ ] A test scans every tracked file except `vendor/` and `node_modules/` for `<path>CLAUDE.md` or `<path>.md` followed by `,`, `§` or `, §` and a quoted heading, and asserts the heading exists in the named file.
- [ ] A bare `CLAUDE.md` resolves to the root file. A `packages/<pkg>/CLAUDE.md` or `docs/....md` path resolves to that file, relative to the repo root.
- [ ] A citation wrapped across lines is matched after joining the comment's lines (`*` / `//` continuation prefixes stripped), and both the `,` and `§` forms are matched.
- [ ] A heading matches by its full text, or by its text before the first opening parenthesis (the form most citations use); the test documents which.
- [ ] The test is registered in `pnpm guards` and is green on `main` (every current citation resolves, tombstones included).

## Notes

This story adds the guard only, so it is deletion-safe before `claude-md-drop-tombstones`.
