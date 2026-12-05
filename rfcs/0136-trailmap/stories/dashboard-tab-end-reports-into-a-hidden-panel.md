---
title: "Dashboard: a pane tab's × reports into a hidden panel when its tab is not selected"
status: draft
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Since trailmap#246, each live pane tab in the dashboard's expanded row has an `×` that ends the pane (`app/assets/javascripts/fleet-format.js:211`, `endButton`). It reports through `data-says` on that pane's prompt `-status` line. That line is inside its `.dtab-panel`, which is `hidden` unless its tab is selected (`app/assets/javascripts/fleet-sessions.js:586`).

So if you click the Agent tab's `×` while Reviewer is showing (or the other way round), "ending…" and the failure text ("Claude has not exited after 20s; not sending exit", `dashboard.js` `runControl`) are never visible, and screen readers don't announce them.

## Acceptance criteria

- Clicking an `×` on a tab that isn't selected shows its progress and its outcome where the operator can see it. Either select that tab first, or report into a status span in `.dtabs` that is always visible.
- A unit or e2e test clicks the `×` on a tab that isn't selected and sees "ending…" (and a failure message) in a visible element.
