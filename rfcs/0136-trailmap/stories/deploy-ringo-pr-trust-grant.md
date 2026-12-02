---
title: "Merge and deploy ringo's pr-trust-grant branch"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trailmap#233
claim: "2026-12-02T04:26:27Z"
assignee: "deploy-ringo-pr-trust-grant"
blocked-by: null
closed-reason: null
---

## Context

`trailmap-external-inbox-trust-forward-screenshots` needs ringo to serve
`GET /api/pr-trust` and `GET /api/external-on-trusted`. Both are on the
btwebooks branch `ringo-pr-trust-grant` (30b5ba1, 3deba45, 7c1db20), which is
three commits ahead of main and not deployed: on 2026-12-02 the deployed
ringo (76509fd) answered 404 to both.

## Acceptance criteria

- `ringo-pr-trust-grant` is merged to btwebooks main and ringo deployed.
- Both endpoints answer 200 through `Setting.ringoBase()` on the deployed trailmap.
