---
title: "release-run-page-npm-banner-tracks-the-live-link"
status: in-progress
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 90
pr: trailmap#280
claim: "2026-12-18T19:40:20Z"
assignee: "release-run-page-npm-banner-tracks-the-live-link"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap. The `rails/` twin has no `/releases` (`rails/DEVIATIONS.md`, "`/releases` is trails-only").

## Context

On alpha0.14 the "waiting on you · npm wants you to log in or approve with your passkey" banner worked, but:

- It appeared some time after the link was printed. It was missing at 51s and present by 3m.
- After the operator approved, the banner kept showing the old link for about 40s while npm caught up. The operator couldn't tell a fresh request from a stale one.
- The text is the same for a login and a 2FA approval. It doesn't say which approval of how many this is, or that the link has changed.
- The banner and the progress list are not pinned. The operator scrolled down to read a log and lost sight of both the banner and the current step.
- When a link expired, nothing said so, and a new link replaced it silently.

## Acceptance criteria

- The banner appears on the first poll after the log prints a `login/cli` or `auth/cli` URL.
- It shows the kind of request (login or 2FA) and when trailmap first saw the link, with npm's roughly 5-minute lifetime stated. The log carries no times, so an issue time and a countdown wait on `ringo-release-log-carries-line-times`.
- When the log moves past the prompt, the banner changes to "approved, continuing…" until the next step marker.
- A replaced link is announced ("the previous link expired; this is a new one") and the button points at the newest link.
- The banner and the current step's name and elapsed time stay visible while the page scrolls, as a sticky header.
- trailmap renders it (the `rails/` twin has no `/releases`: `rails/DEVIATIONS.md`, "`/releases` is trails-only", the operator's decision for trailmap#260), and there is a test over a captured alpha0.14 log.
