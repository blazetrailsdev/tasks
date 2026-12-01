---
title: "trailmap: drift request test covers /graphs/parity/data.json"
status: draft
updated: 2026-12-01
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

trailmap#228 added `test/requests/openapi-drift.test.ts`, which sends the parameterless JSON GETs that have a schema through the whole stack, so the drift check compares each response with `tmp/openapi.json`. `/graphs/parity/data.json` was left out: it did not answer 200 there, because the test has no stats database. `test/requests/packages.test.ts` shows the setup (`createScratchStatsDatabase` plus `STATS_DB=:memory:`).

## Acceptance criteria

- [ ] The drift test covers `/graphs/parity/data.json` against a scratch stats database.
