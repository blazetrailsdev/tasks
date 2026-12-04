---
title: "Dashboard with 3 open terminals hits a 101 ms long task against live ringo"
status: in-progress
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#242
claim: "2026-12-04T12:16:19Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

trailmap#224 re-measured /dashboard with 3 open terminals against live ringo: headless Chromium at 1400px, PerformanceObserver `longtask` entries over 15 s. Across four runs the longest task was 101, 0, 95 and 0 ms, which is at the 100 ms bar of terminal-paint-review-fixes, not under it. The 390px run had none. Likely sources: `paintScreen` (`app/assets/javascripts/pane-loop.js`) taking its whole-screen `innerHTML` fallback when a line is unbalanced, or the first paint of a 2000-row screen when a terminal opens.

## Acceptance criteria

- Attribute the long tasks with a profile (DevTools trace or `longtask` attribution): whole-screen fallback, first paint, or the list's morph.
- The longest task stays under 80 ms across 5 runs with 3 terminals open against live ringo, recorded in the PR.
