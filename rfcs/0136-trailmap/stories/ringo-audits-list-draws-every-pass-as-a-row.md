---
title: "ringo's Audits list draws every pass as a row; group on pass/passes from /audit-reports"
status: in-progress
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#254
claim: "2026-12-05T20:39:09Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

Surfaced by trailmap#230.

trailmap's `/audits` lists an audit of several passes once and opens the latest. ringo's Audits list reads the same reports from `GET /audit-reports` (btwebooks `webhook/trailmap.go:73-83`, the `trailmapAudit` row) and still draws every pass as its own row: `arel` is six rows there.

Since #230 every row of `GET /audit-reports` carries `pass` and `passes` (`app/controllers/audit-reports-controller.ts`, `index`); a row is its audit's latest when the two are equal, and rows of one audit share `(repo, slug)`.

Expected: ringo's list shows one row per `(repo, slug)`, the latest pass, with the count, or links out to trailmap's `/audits` and stops listing audits itself. Decide which first: if ringo's Audits page is being retired in favour of trailmap's, close this as wontfix against that story.

## Acceptance

- `trailmapAudit` reads `pass` and `passes`.
- ringo's Audits list has one row per audit, at its latest pass, or no audit rows at all.
