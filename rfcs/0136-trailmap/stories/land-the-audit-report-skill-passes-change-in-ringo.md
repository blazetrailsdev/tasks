---
title: "Land the audit-report skill's passes change on btwebooks main"
status: in-progress
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trailmap#237
claim: "2026-12-03T15:43:16Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

Surfaced by trailmap#230.

The `audit-report` skill is versioned in ringo (`deanmarano/btwebooks`, `skills-audit-report/`), symlinked from `trails/.claude/skills/audit-report`. The change that tells an audit agent a slug takes many passes is committed there on the local branch `feat/audit-report-passes` (`2f450d1`, worktree `btwebooks/.claude/worktrees/audit-report-passes`) and is not on `main`. btwebooks has no remote but `dokku`, where a push deploys, so it was not pushed or merged.

Until it lands, agents still read the old SKILL.md, which never says a slug can be posted again, and they keep minting slugs per revision (`trails-talk-v1`, `-v2`, `-v3`, `-v3-1` on production), which #230's grouping cannot join.

## Acceptance

- `skills-audit-report/SKILL.md` on btwebooks `main` has the "One slug, as many passes as the audit takes" section, and `run.sh` prints `pass N of M` from trailmap's answer.
- `run.sh` against a trailmap that answers neither `pass` nor `passes` prints the URL as before.
- The worktree and branch are removed once merged.
