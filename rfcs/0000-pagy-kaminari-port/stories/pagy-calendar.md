---
title: "Port Pagy::Calendar and its units"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: pg-paginators
packages: ["pagy", "activesupport"]
deps: ["pagy-offset"]
deps-rfc: []
est-loc: 750
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `classes/calendar/**`, `paginators/calendar.rb`, on activesupport time.

## Acceptance criteria

- Calendar class tests (49) and `paginators/calendar_test` (11) pass.
