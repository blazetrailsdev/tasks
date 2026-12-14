---
title: "tasks new and tasks rehome refuse the retired surfaced-deviations RFCs"
status: draft
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: filing
packages: []
deps: [trails-docs-name-package-rfcs, agent-prompts-name-package-rfcs]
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

0141, 0142, 0154, 0158 and 0189 stay `active` while their ready and blocked stories finish, so the terminal-RFC checks in `src/authoring.ts:354` and `src/rehome.ts:80` let new stories in. The refusal at `src/authoring.ts:359` also recommends `0023-surfaced-deviations`, which is closed.

## Acceptance criteria

- [ ] `tasks new` and `tasks rehome --to` refuse the five RFCs and name the package RFC to use. When the package is unknown, the message says how to find it.
- [ ] The terminal-RFC refusal no longer mentions 0023.
- [ ] The five RFCs still accept every status verb, so their remaining stories can be finished.
- [ ] Tests cover both verbs.
