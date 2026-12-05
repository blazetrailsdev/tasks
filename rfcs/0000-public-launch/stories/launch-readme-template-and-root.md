---
title: "READMEs: the package README template, and the root README rewritten from scratch"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages: ["scripts", "website"]
deps: [launch-package-readiness-gate]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 1. The root `README.md` is ~850 lines and holds the hand-maintained parity snapshot, which was stale on 2026-12-03. `launch-website-getting-started-and-limits` makes that table generated.

## Acceptance criteria

- [ ] A template (`docs/package-readme-template.md`) with the sections from RFC § 4 item 1, plus a generator that fills the parity row and the upstream line from the parity outputs and `vendor/sources.ts`, so those two lines are never hand-typed.
- [ ] The root README rewritten from scratch: what trails is, the five-minute start, the generated parity table, links to the website, the package list, and licensing. Methodology moves to `CONTRIBUTING.md` and the website.
- [ ] Two packages (`activerecord`, `rack`) rewritten on the template as the worked examples for the batches.
