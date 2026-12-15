---
title: "tasks new and tasks rehome refuse the blocked holding RFC"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: filing
packages: []
deps: [tasks-cli-refuses-retired-buckets, sunset-prompt-sends-blocked-stories-to-package-rfcs]
deps-rfc: []
est-loc: 40
priority: null
pr: tasks#433
claim: "2026-12-14T22:51:14Z"
assignee: "check-blockers-moved-from-buckets"
blocked-by: null
closed-reason: null
---

## Context

`0123-blocked-convergence-holding` is `active` and still takes stories: seven between 2026-12-06 and 2026-12-14. `RETIRED_BUCKETS` in `src/retired-buckets.ts:12` holds the five surfaced-deviations RFCs, and `tasks new` (`src/authoring.ts:364`) and `tasks rehome` (`src/rehome.ts:89`) refuse whatever it lists.

The btwebooks sunset prompt sends blocked stories to 0123, so it has to be changed and deployed first.

## Acceptance criteria

- [ ] `tasks new` and `tasks rehome --to` refuse 0123 and name the package RFC to use, as they do for the five buckets.
- [ ] The comment on `RETIRED_BUCKETS` covers 0123, which is a holding RFC and not a surfaced-deviations bucket.
- [ ] Status verbs still work on the stories in 0123.
- [ ] 0123's README says it takes no new stories and where a blocked story goes instead.

## Notes

`src/rehome.test.ts` runs its refusal test over every entry in `RETIRED_BUCKETS`, so a new entry is covered there.
