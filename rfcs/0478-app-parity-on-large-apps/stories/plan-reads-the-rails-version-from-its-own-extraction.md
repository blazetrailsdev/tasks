---
title: "plan reads the Rails version without a second Ruby process"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

`printRails` (`packages/app-parity/lib/rails-version.ts`) prints the Rails version line. The report and `scaffold`
give it the `config/application.rb` they have already extracted. `plan` (`packages/app-parity/lib/plan.ts`) and
`plan gems` (`packages/app-parity/lib/gem-order.ts`) print the line before they extract, so each starts a Ruby process
for that one file, and extracts it again after.

## Acceptance criteria

- [ ] `plan` and `plan gems` start one Ruby process fewer, and their first line stays the version line.
- [ ] What `readPlan` returns does not change.
