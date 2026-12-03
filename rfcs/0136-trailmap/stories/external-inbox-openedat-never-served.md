---
title: "external-inbox-openedat-never-served"
status: draft
updated: 2026-12-03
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

## Context

The pulls tab's External inbox (`app/assets/javascripts/external-prs.js`, `row()`) draws `opened <time>` from `pr.openedAt`. Ringo's `ExternalPR` (btwebooks `webhook/external.go:26-36`) has no such field, so the segment never renders against real ringo. Found in trailmap#237's review.

## Acceptance criteria

- Either ringo records and serves `openedAt` for an external PR (set when `opened` arrives), or the client stops reading it.
- `test/assets/external-prs-dom.test.ts` covers whichever shape is kept.
