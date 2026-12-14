---
title: "trails docs send findings to the package RFC"
status: draft
updated: 2026-12-14
rfc: "0000-surfaced-deviations-into-package-rfcs"
cluster: filing
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails `CLAUDE.md` (lines 104 and 263-265) and `.github/copilot-instructions.md:21` name the `<package>-surfaced-deviations` bucket as the place to file a finding no active RFC fits. Every package now has an RFC with `status: backlog` in `rfcs/<number>-<package>`.

## Acceptance criteria

- [ ] Both files name the package RFC as the fallback, after a best-fit active RFC.
- [ ] The text says how to find it, with a command that works, and that its stories are spawned by hand and never enter the ready queue.
- [ ] `git grep surfaced-deviations` in trails finds no remaining filing instruction.
