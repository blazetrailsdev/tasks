---
title: "RFC Session tab: key pad falls below the fold on a phone"
status: draft
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`app/assets/stylesheets/application.css:1509` sizes the RFC Session tab's terminal
as `#rfcSessionScreen { height: calc(100vh - 360px); min-height: 360px; }`. On a
390x844 phone the page header, tabs and status chip above it are taller than
the 360px budget, so the prompt's key pad lands below the fold. Seen while
shooting trailmap#253; it predates that PR.

## Acceptance criteria

- At 390x844 the Session tab's key pad is fully visible without scrolling (terminal height accounts for the actual chrome above it, e.g. a flex column filling the viewport).
- Desktop height unchanged or better.
- Screenshot proof at 390px with innerWidth checked.
