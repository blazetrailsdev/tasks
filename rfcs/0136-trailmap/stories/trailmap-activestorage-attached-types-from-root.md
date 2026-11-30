---
title: "trailmap imports ActiveStorage attached types from the package root"
status: in-progress
updated: 2026-11-30
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trailmap#224
claim: "2026-11-30T14:43:25Z"
assignee: "preview-reads-ringo-through-get-only-proxy"
blocked-by: null
closed-reason: null
---

## Context

After trailmap#217, `app/models/audit.ts:4-5` and `app/models/refinement.ts:2-3` still import types from the deep subpaths `@blazetrails/activestorage/attached/model` (`ClassMethods`) and `/attached/one` (`One`). The 0.1.0-alpha0.3 root `dist/types/index.d.ts:36-37` exports `Model` and `One`, and its package.json exports map lists no `./attached/*` entry.

## Acceptance criteria

- Both files import `One` (and `ClassMethods`, through `Model` or a root export) from the package root.
- If `ClassMethods` has no root-reachable spelling, file a trails story against RFC 0100 instead of keeping the deep path.
