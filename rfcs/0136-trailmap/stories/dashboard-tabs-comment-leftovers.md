---
title: "Dashboard tabs: stale End pane comments and blank lines left from paneActions"
status: draft
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Leftovers after trailmap#246 moved End pane onto the tab's `×`:

- `app/assets/stylesheets/application.css:945`: the `.terminal-head` comment still says "then Open pane and End pane".
- `app/assets/javascripts/fleet-sessions.js:587`: "Each pane's prompt id; End pane reports on its `-status` line" belonged to a local `promptId` that has since been removed. It now sits above `terminal`.
- `fleet-sessions.js` has three blank lines where `paneActions` was, and `sessionDetail`'s doc comment ends with unevenly wrapped lines.

## Acceptance criteria

- The comments describe the code as it is, the blank lines are gone, and the doc is re-wrapped. No change in behaviour.
