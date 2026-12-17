---
title: "claude-md citation guard checks bare § and JSON-escaped citations"
status: in-progress
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11518
claim: "2026-12-17T01:11:01Z"
assignee: "claude-md-citation-guard-covers-bare-section-and-json"
blocked-by: null
closed-reason: null
---

## Context

`scripts/claude-md-citations.test.ts` (`CITATION_RE`) only matches `<file>.md, "Heading"` and `<file>.md § "Heading"`. In trails#11511 the review found citations of removed CLAUDE.md headings that the guard missed:

- A bare `§ "Heading"` with no file before it (`packages/*/CLAUDE.md` prose citing another package's section, e.g. `packages/pagy/CLAUDE.md:52`).
- `"root § ..."` / "in the root `CLAUDE.md`" phrasing (`packages/trailties/CLAUDE.md`).
- A JSON string, where the quote is escaped (`\"`) and `§` is written `\u00a7` (`parity/baseline.json`, `call-mismatches-exclude/*.json`).
- A heading split across string concatenation with `\"` (`parity/conventions.ts`).

## Acceptance criteria

- [ ] The guard resolves a bare `§ "Heading"` against the citing file's own package `CLAUDE.md`, then the root file.
- [ ] JSON files are decoded before matching, so `\"` and `\u00a7` citations are checked.
- [ ] A test case covers each of the four shapes above, and the guard is green on main.
