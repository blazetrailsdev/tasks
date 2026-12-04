---
title: "trailmap vendors trails#11027 and survives abandoned requests in production"
status: in-progress
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#241
claim: "2026-12-04T02:16:18Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

trails#11027 fixed trailmap's production hang. The trails Node server gives each request one of 5 pool threads, and a request whose client hung up while it was queued held its thread forever. Once all 5 were held, the server accepted connections and answered none of them. The fix is in trails, so trailmap is still affected until it vendors a trails build that contains it.

These are the remaining acceptance criteria of `web-survives-clients-that-disconnect-mid-request`, which closed when #11027 merged.

## Acceptance criteria

- trailmap's vendored `@blazetrails/*` tarballs include trails#11027, and the change is deployed.
- On production, `ab -c 8 -t 5 http://<trailmap web listener>/` followed by `curl -m 5 http://<listener>/up` returns 200, three runs in a row. Before the fix, this hung the server within 2–3 runs.
- `docs/deploy.md`'s hang section names this cause: a hung web process with an idle event loop, and requests that never log `Started`, means pool threads held by abandoned requests. Check the vendored trails includes #11027 first.
