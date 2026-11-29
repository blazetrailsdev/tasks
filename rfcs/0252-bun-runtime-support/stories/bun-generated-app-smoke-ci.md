---
title: "Non-blocking Bun CI job: generated-app smoke and the sqlite suite"
status: in-progress
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: ci
packages: [trailties, activerecord]
deps: [zeitwerk-hooks-via-bun-plugin, bun-sqlite-driver]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10897
claim: "2026-11-29T13:32:00Z"
assignee: "bun-generated-app-boot-active-job-options-toh"
blocked-by: null
closed-reason: null
---

## Context

The RFC's § CI and § Verification.

## Acceptance criteria

- [ ] The job installs Bun 1.4.x (the 1.4.0 floor, RFC Open question 2) and runs `trails new`, `db:migrate`, `server` plus one request, and `test` under `bun`.
- [ ] It runs the activerecord sqlite suite on `bun-sqlite`.
- [ ] It is `continue-on-error`. Making it required is `bun-ci-required-check` (RFC Open question 1).
