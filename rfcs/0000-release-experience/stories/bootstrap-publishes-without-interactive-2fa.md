---
title: "Bootstrap's first publish of a new package needs at most one operator approval"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: ringo-runner
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

alpha0.11's Bootstrap published 7 new packages, and npm asked for a browser approval per publish. npm warns that 2FA-bypass tokens are being restricted for direct publishing.

## Acceptance criteria

- Decide and record how Bootstrap authenticates: one approval per run, or trusted publishing configured for the new packages right after the first publish.
- A run with N new packages asks the operator at most once.
