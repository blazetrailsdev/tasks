---
title: "Announcement: final HN, Reddit and DHH copy with numbers from the parity outputs"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: announce
packages: ["website"]
deps: [launch-fresh-machine-dry-run, launch-dean-is-post]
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

The drafts are in RFC § 4. Their numbers are placeholders (`XX%`, `99.x%`).

## Acceptance criteria

- [ ] The final copy lives in a PR to the tasks repo at `rfcs/0000-public-launch/drafts/announcements.md`.
- [ ] Every number comes from one parity run, recorded by commit SHA, and matches the website table on that day.
- [ ] The duration claim ("the last year") is checked against the repo's first commit, and is stated the same way in every post.
- [ ] Every link resolves: the site, the playground, the repo, the OpenAPI page and the dean.is post.
- [ ] Closes when the owner approves the draft PR. Posting is the owner's, from their own accounts, and is not part of this story.
