---
title: "Port Pagy::Calendar and its units"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy", "activesupport"]
deps: ["pagy-offset"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11300
claim: "2026-12-09T18:18:50Z"
assignee: "pagy-calendar"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `classes/calendar/**`, `paginators/calendar.rb`, on activesupport time.

## Acceptance criteria

- Calendar class tests (49) and `paginators/calendar_test` (11) pass.
