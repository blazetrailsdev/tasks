---
title: "trails docs send findings to the package RFC"
status: in-progress
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: filing
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11432
claim: "2026-12-14T15:28:55Z"
assignee: "agent-prompts-name-package-rfcs"
blocked-by: null
closed-reason: null
---

## Context

Three passages in trails name the `<package>-surfaced-deviations` bucket, for two reasons. `CLAUDE.md:263-265` is the filing instruction: where a finding goes when no active RFC fits. `CLAUDE.md:104` and `.github/copilot-instructions.md:21` are the converge-never-ratify rule: a story in a bucket is debt, not permission. Every package now has an RFC with `status: backlog` in `rfcs/<number>-<package>`.

## Acceptance criteria

- [ ] `CLAUDE.md:263-265` names the package RFC as the fallback after a best-fit active RFC. It says how to find it, with a command that works, and that its stories are spawned by hand and never enter the ready queue.
- [ ] `CLAUDE.md:104` and `.github/copilot-instructions.md:21` cover deviation stories in a package RFC as well as in a bucket, so a moved story stays under the rule.
- [ ] No filing instruction in trails names a bucket.
