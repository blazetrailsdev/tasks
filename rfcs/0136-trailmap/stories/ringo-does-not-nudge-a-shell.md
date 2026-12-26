---
title: "ringo reports an agent that never started, and does not type into its shell"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On 2026-12-26 ringo spawned a reviewer for blazetrailsdev/sidekiq#1, the first in that repository. Claude Code stopped at "Trust this repository?" and exited, leaving a bare fish prompt. ringo saw an idle pane with no review and typed its nudge into it three times, so the shell tried to run the text of the nudge as commands. After the third it logged "reached the nudge cap; leaving it for a human", and the PR page showed only a reviewer that was waiting.

In ringo (`~/github/deanmarano/btwebooks`), the nudge is `webhook/reviewer_nudge.go`, and the pane is started from `webhook/handler.go`. A spawned worker in an untrusted repository would stop the same way.

## Acceptance criteria

- [ ] ringo does not type a nudge into a pane whose agent is not running.
- [ ] A reviewer or worker that exits at startup is reported with the reason, "this folder is not trusted" included, where the operator sees it on the dashboard.
- [ ] Go tests cover a pane at a shell prompt and a pane with a running agent.
