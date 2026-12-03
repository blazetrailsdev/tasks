---
title: "AGENTS.md: a root file for contributors and a per-package file for app developers' agents"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages: ["scripts"]
deps: [launch-readme-template-and-root]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 3 and Open question 6. `CLAUDE.md` (root and per package) holds the contributor rules for Claude; there is no `AGENTS.md`, which other agents (Codex, Copilot, Cursor) read, and `.github/copilot-instructions.md` is the only other agent file.

## Acceptance criteria

- [ ] Root `AGENTS.md` for contributors: what the repo is, how to run one test file, the parity gates, and pointers to `CLAUDE.md` and `CONTRIBUTING.md`; it does not copy their rules.
- [ ] Each published package has an `AGENTS.md`, shipped in the tarball, for an agent working in an application: the Rails-name → trails-name rules, which calls are async, the package's deviations, and where its API reference lives. Its facts come from the same generator as the README where they overlap.
- [ ] The readiness gate reports the column green.
