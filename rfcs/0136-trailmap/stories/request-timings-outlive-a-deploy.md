---
title: "Request timings are lost at every deploy"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The only record of how long a page takes is lograge's line per request on the container's stdout (duration, view and db time). A deploy replaces the container and its log, and nginx logs no timing. So trailmap#308, which set out to make the slow pages faster, cannot be compared before and after its own deploy, and its figures came from a loaded development box.

`config/` sets lograge up (story `adopt-lograge-in-trailmap-production`); docs/deploy.md describes the app's mounts.

## Acceptance criteria

- [ ] Request timings (controller, action, status, duration, db) outlive a deploy, with a stated retention.
- [ ] One documented command or page gives p50 and p95 per controller action over a chosen period.
- [ ] docs/deploy.md says where they are kept.
