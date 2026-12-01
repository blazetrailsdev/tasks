---
title: "trails-tsc openapi: statuses from conditional and typed expressions, and a typed json body"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: [trails-tsc]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10971
claim: "2026-12-01T17:55:55Z"
assignee: "openapi-status-from-conditional-and-typed-expressions"
blocked-by: null
closed-reason: null
---

## Context

Running `trails-tsc-views openapi` on trailmap (trailmap#228) prints 13 warnings:

- `status: cond ? 404 : 200` "is not a known status code": RfcPagesController#storyList, RepoIssuesController#show, RepoPullsController#show, RepoProjectsController#show, ProbesController#ready.
- `status: x.status` (a variable): FleetController#control/#screen, SessionsController#steps/#api, DeploysController#log/#screen.
- FleetController#stories: "json body is untyped (Record<string, unknown>)".

Extractor: `packages/trails-tsc/lib/plugins/openapi.ts`.

## Acceptance criteria

- [ ] A conditional whose arms are literal statuses emits a response for each arm.
- [ ] A status typed as a union of numeric literals is resolved through the checker.
- [ ] trailmap's run emits no warnings for the ternary cases.
