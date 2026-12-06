---
title: "Repo: issue and PR templates, code of conduct, and a contributing guide for outsiders"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["scripts"]
deps: []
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

The trails repo on main (2026-12-04) has `CONTRIBUTING.md`, but no `.github/ISSUE_TEMPLATE/`, no pull request template and no `CODE_OF_CONDUCT.md`. `CONTRIBUTING.md` is written for agents and the task database: it assumes `pnpm tasks`, the tasks repo and the parity gates. After launch, the first outside contributors arrive with neither.

## Acceptance criteria

- [ ] Issue templates for a bug (with trails version, Node version and a reproduction, or a playground share link) and for a parity gap (with the Rails `file:line`).
- [ ] A pull request template.
- [ ] `CODE_OF_CONDUCT.md`.
- [ ] A short "contributing from outside" section at the top of `CONTRIBUTING.md`: how to pick work without the task database, and which gates to run before opening a PR.
