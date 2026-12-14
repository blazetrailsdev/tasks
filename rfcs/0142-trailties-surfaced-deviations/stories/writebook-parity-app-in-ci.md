---
title: "Run parity:app writebook with floors in CI"
status: draft
updated: 2026-11-29
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["parity"]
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

`pnpm parity:app writebook` (trails#10907) runs only locally. The Unit Tests CI job has no `vendor/` tree, so the Ruby extractor (`scripts/parity/app-compare/extract-ruby-app.rb`) cannot read `vendor/writebook/v1.2.9`. Today it reports API 296/307 and tests 312/315. Nothing stops a regression.

## Acceptance criteria

- A CI step in a job that populates `vendor/` (as the Rails API/Test Comparison job does) runs `pnpm parity:app writebook --min-api <current> --min-tests <current>`.
- The floors are set to the current percentages, and only ever raised.
