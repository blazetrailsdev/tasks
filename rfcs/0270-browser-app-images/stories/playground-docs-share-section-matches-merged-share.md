---
title: "Playground docs: re-check the Share section against merged #11357"
status: in-progress
updated: 2026-12-12
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11382
claim: "2026-12-12T15:53:03Z"
assignee: "playground-docs-share-section-matches-merged-share"
blocked-by: null
closed-reason: null
---

## Context

trails#11359 added `packages/website/docs/playground/index.md`, whose "Sharing an app over WebRTC" section, Share bullet and Cloudflare dependency row describe trails#11357 as reviewed at head 6f55c21696. #11357 merged at head b2a227f840 (merge b4faf9c6c9), so later review rounds may have changed names, paths, limits or flow (`src/host/share.ts`, `src/share/frames.ts`, `share.html`, `signaling/worker.ts`, `SHARE_TTL_MS`, ICE mint cap, `/shares/:share/ice`, path guard, 30s 504, `SHARE_ORIGIN`).

## Acceptance criteria

- Diff 6f55c21696..b2a227f840 of #11357 and update every claim in the page's Share section, Share bullet and Cloudflare row that changed.
- The SVG share diagram's labels match the merged file names and routes.
- No claim in the page names a file or variable absent from main.
