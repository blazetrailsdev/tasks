---
title: "script/tandem compares the repo issues pager links between the two apps"
status: blocked
updated: 2026-11-07
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: [actionpack]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trailmap#106
claim: "2026-11-01T14:56:30Z"
assignee: "attribute-rejects-a-name-that-shadows-base"
blocked-by: "Still live 2026-11-07: trailmap-rails container dates 2026-10-26, before trailmap#102; rerun script/tandem after the next Rails deploy and close on SAME"
closed-reason: null
---

## Context

trailmap#102 moved the repo issues pager to `this.repoIssuesPath(..., { state, page })` (`app/controllers/repo-issues-controller.ts`) and its twin to `repo_issues_path` (`rails/app/controllers/repo_issues_controller.rb`). Rails sorts query keys, so it writes `page` before `state`. `script/tandem` was not run on that change, so the trails side's order is unverified.

## Acceptance criteria

- `script/tandem` compares a paged `/:owner/:repo/issues` response between the two apps.
- Any difference in the links is fixed, in trails if `to_query` ordering is the cause.

## Re-checked 2026-12-14

`rails/script/tandem` now requests `/blazetrailsdev/trails/issues?page=2&state=closed`, and the running trailmap-rails container (2026-12-04) is newer than trailmap#102. What is left is to run it and close this on `SAME`, or fix the difference.
