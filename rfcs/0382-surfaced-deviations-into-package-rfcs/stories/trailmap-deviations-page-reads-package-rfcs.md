---
title: "The package deviations page lists stories from the package RFC"
status: in-progress
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trailmap#273
claim: "2026-12-14T15:28:55Z"
assignee: "agent-prompts-name-package-rfcs"
blocked-by: null
closed-reason: null
---

## Context

`/packages/:name/deviations` collects open stories from RFCs whose id is `<number>-<name>-surfaced-deviations`, plus 0023 (trailmap `app/controllers/packages-controller.ts:506-525`; Rails twin `rails/app/controllers/packages_controller.rb:191-193`). A story moved to the package RFC would drop off the page.

## Acceptance criteria

- [ ] The page also lists open stories from the RFC with `status: backlog` whose directory is `<number>-<name>`.
- [ ] Stories still in 0141, 0142, 0154 or 0189 keep showing until they finish or move. 0158 is not listed today, because its id does not end in `-surfaced-deviations`, and stays unlisted.
- [ ] The trails app and the Rails twin agree, and both have a test with a story in each home.
