---
title: "Log client-only UI actions (tabs, toggles, cancelled confirms) on /log"
status: draft
updated: 2026-12-10
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`/log` (trailmap#265) records every state-changing page request
(`app/controllers/concerns/action-log.ts`, `rails/app/controllers/concerns/action_log.rb`).
It cannot see actions that never reach the server: switching tabs, opening a
terminal, toggling a filter, cancelling a confirm dialog. The request was to log
"button clicks, everything".

## Acceptance criteria

- Page scripts report client-only interactions worth keeping (the dashboard's row
  details and filters, RFC/story tab switches, a cancelled confirm) to one beacon
  endpoint, written as `UiAction` rows with a `client` verb, in both apps.
- `/log` shows them in words through `LogsHelper` / `logs_helper.rb`, and they can
  be hidden, so they don't drown the actions that changed something.
- The beacon is CSRF-protected, rate-limited per page load, and tested in both apps.
