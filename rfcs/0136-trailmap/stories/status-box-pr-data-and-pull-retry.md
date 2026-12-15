---
title: "status-box-pr-data-and-pull-retry"
status: draft
updated: 2026-12-15
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

# Port ringo's "PR data" refresh and pull-failure retry pills to the Status box

## Context

ringo's dashboard (`btwebooks/webhook/dashboard.go:353,356`) has two more
clickable status pills than trailmap's Status box (trailmap#276):

- `refreshPRPill`: POST `/refresh-github` re-polls GitHub for mergeability,
  CI and labels (`refreshGithubNow`, `dashboard.go:1960`).
- `pullFailPill` is clickable: POST `/pull-retry` (`retryPull`, `dashboard.go:2357`).

trailmap draws the pull-failure pill (`app/views/dashboard/index.html.tse`,
`#pullFailPill`) but cannot act on it, and has no PR-data pill.

## Acceptance criteria

- Both controls are in `FLEET_CONTROLS` / `Fleet::CONTROLS`, with `/log`
  sentences in both apps.
- A "PR data" button pill and a clickable pull-failure pill, using the Status
  box's `data-refresh` handler.
- dashboard-e2e drives both.
