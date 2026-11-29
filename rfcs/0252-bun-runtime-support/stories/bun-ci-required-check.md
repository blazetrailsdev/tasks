---
title: "Make the Bun CI job a required check"
status: blocked
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: ci
packages: [trailties]
deps: [bun-generated-app-smoke-ci]
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: "2026-11-29T13:32:00Z"
assignee: "bun-generated-app-boot-active-job-options-toh"
blocked-by: "needs two weeks of green bun-tests runs after the job lands (bun-generated-app-smoke-ci)"
closed-reason: null
---

## Context

RFC Open question 1, recommendation (b).

## Acceptance criteria

- [ ] After two weeks of green runs, the Bun job drops `continue-on-error` and becomes a required check.
