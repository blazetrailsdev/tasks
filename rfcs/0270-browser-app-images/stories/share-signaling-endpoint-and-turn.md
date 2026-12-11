---
title: "A Cloudflare Worker signals shares and mints Cloudflare TURN credentials"
status: blocked
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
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
function, …) and which TURN provider supplies credentials was an operator
decision.

**Decided (operator, 2026-12-11):** signaling runs on a **Cloudflare Worker**,
and TURN is **Cloudflare Calls TURN**. The Worker keeps each share id's offer
and answer in a Durable Object (or KV) with a short TTL and deletes them once
both sides have read them. It also mints short-lived TURN credentials from the
Calls TURN key, so the key never reaches the browser. The Worker's source and
its `wrangler` config live in the trails repo and deploy from CI. That needs a
Cloudflare account, an API token, and the TURN key id and token as repo
secrets, which the operator provides.

## Acceptance criteria

- [x] The operator names the signaling host and the TURN provider (Cloudflare Worker; Cloudflare Calls TURN).
- [ ] A Cloudflare Worker, deployed from CI with `wrangler`, relays one offer and one answer per share id and forgets them (deleted after both are read, and on a TTL of a few minutes otherwise). It never sees a request or a response.
- [ ] The Worker returns the ICE server list: Cloudflare STUN, plus TURN credentials minted per share from the Calls TURN key, with a TTL of hours at most. The key stays a Worker secret.
- [ ] The playground build reads the Worker's URL from config. A build without it hides **Share app**.
- [ ] Tests cover the Worker's exchange and expiry (Miniflare or `wrangler dev`).
