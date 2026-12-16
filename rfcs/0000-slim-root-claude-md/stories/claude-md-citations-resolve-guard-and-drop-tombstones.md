---
title: "Guard CLAUDE.md citations and drop Moved-to tombstones"
status: ready
updated: 2026-12-16
rfc: "0000-slim-root-claude-md"
cluster: claude-md-slim
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

33 root `CLAUDE.md` sections are tombstones ("Moved to packages/<pkg>/CLAUDE.md ... heading kept for citations"), kept only because 117 code citations of the form `CLAUDE.md, "Section"` name them (757 citations of 88 headings in all, `git grep -E 'CLAUDE\.md,? "'` under packages/, scripts/, eslint\*).

## Acceptance criteria

- [ ] A test (registered in `pnpm guards`) asserts every `<path>.md, "Heading"` citation resolves to a heading in the named file.
- [ ] All 33 "Moved to" / "Ratified in" sections are deleted from root `CLAUDE.md`.
- [ ] The 117 citations are rewritten to name the file the section now lives in.
- [ ] The top-of-file note promising headings are kept as pointers is removed.
