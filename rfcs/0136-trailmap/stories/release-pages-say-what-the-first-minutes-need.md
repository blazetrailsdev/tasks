---
title: "Release pages: the first seconds of a run, live clocks, and what one npm approval covers"
status: in-progress
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trailmap#289
claim: "2026-12-23T00:38:05Z"
assignee: "release-pages-say-what-the-first-minutes-need"
blocked-by: null
closed-reason: null
---

## Context

**Repo:** trailmap (`/releases` is trails-only, `rails/DEVIATIONS.md`).

Small gaps the operator met on the release pages while starting v0.1.0-alpha0.17 on 2026-12-22:

- Just after Start, the header said "running" for at least 8 seconds while every step was "pending" and there was no "Now:" line.
- The run page was seen scrolled down to Progress. This did not reproduce in Chromium or Firefox, from a scrolled index or on a reload, so it was probably the browser driver used that day.
- The New release dialog's "last completed … 2m 33s ago" (`app/views/releases/plan.html.tse:11`) is rendered once. It said the same thing several minutes later, when Start was pressed.
- "Now: Bootstrap · started ago" had no time in it on the first poll of a new step. The view renders `data-since` empty (`app/views/releases/show.html.tse:46`), and the text comes only from the next clock tick (`app/assets/javascripts/release-live.js:154`).
- "Approval 1 of this step" (`show.html.tse:58`) does not say how many to expect, and the step's note says npm "asks you to approve each" (`app/models/release.ts:219`). One approval covered all three new packages, twice that day, because npm offers to skip further approvals for 5 minutes.

## Acceptance criteria

- Between Start and ringo's first step marker the page says the run is starting.
- A run page opened without a URL fragment shows its header.
- The dialog's CI age keeps counting while the dialog is open, and the CI state is read again before Start is accepted.
- A clock is never drawn empty: its text is filled in the same update that adds it.
- The approval banner names the packages waiting to be published, and says that choosing npm's 5-minute skip lets one approval cover them. The Bootstrap note no longer says "each".
