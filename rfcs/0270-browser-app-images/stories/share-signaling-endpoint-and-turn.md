---
title: "share-signaling-endpoint-and-turn"
status: blocked
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-04T16:17:15Z"
assignee: "playground-loads-action-cable-and-turbo"
blocked-by: "operator decision: signaling host and TURN provider not yet named"
closed-reason: null
---

## Context

`share-a-running-app-view-peer-to-peer` needs a stateless signaling endpoint
(SDP offer/answer exchange) and a TURN fallback. The website is served from
GitHub Pages (`.github/workflows/pages.yml`), which has no server, so neither
has a home. Which host runs signaling (a Cloudflare Worker, a Deno Deploy
function, …) and which TURN provider supplies credentials is an operator
decision; it adds infrastructure and a credential outside this repo.

## Acceptance criteria

- [ ] The operator names the signaling host and the TURN provider.
- [ ] A stateless signaling endpoint exists that relays one offer and one answer per share id and forgets them, and the playground build reads its URL and the ICE server list from config.
