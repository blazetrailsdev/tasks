---
title: "Release: every listed package publishes at one version and installs from tarballs"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: release
packages: ["trailties"]
deps: [launch-license-notices, launch-third-party-licence-audit]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Bar item 5: the launch install path must work from published tarballs, not from the workspace.

## Acceptance criteria

- [ ] `pnpm pack` for every package the website lists. An empty directory installs the tarballs and runs `trails new` → `generate scaffold` → `db:migrate` → a request, on SQLite, PostgreSQL and MariaDB.
- [ ] One coordinated version (RFC Open question 3) and a changelog entry.
- [ ] Missing `files`, `exports` or peer entries found by the run are fixed here.
