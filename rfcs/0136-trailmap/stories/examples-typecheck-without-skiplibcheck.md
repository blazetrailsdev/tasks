---
title: "Every example's tsconfig type-checks trails' published declarations without skipLibCheck"
status: draft
updated: 2026-12-07
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11211 dropped `skipLibCheck` from `examples/browser-sqlite/web/tsconfig.json` and added `ESNext.Temporal` to its `lib`. CI's examples-typecheck job now holds the published `dist/*.d.ts` against that one app. Seven other examples still set `"skipLibCheck": true`: chatter, conduit, cloudflare-worker, homepage, twitter-clone, serverless-lambda and electron-writebook (each `examples/<name>/tsconfig.json`). Declarations that only those apps import, such as actionview, actioncable and the Rails engines, are never checked the way a user's app checks them.

## Acceptance criteria

- No `examples/*/tsconfig.json` sets `skipLibCheck`; each names the `lib` the declarations need (`ESNext.Temporal`).
- Every declaration error this exposes is fixed in the owning package, not in the example. A Rails-shaped override carries the block-comment directive from CLAUDE.md, "Override signature on the instance side".
- CI's examples-typecheck stays green.
