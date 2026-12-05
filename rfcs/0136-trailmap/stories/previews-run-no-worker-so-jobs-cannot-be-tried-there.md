---
title: "Previews run no worker, so the delayed test push sleeps inside the request and no job can be tried on a preview"
status: in-progress
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trailmap#252
claim: "2026-12-05T13:54:08Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Problem

`scripts/preview.sh` scales a preview to `web=1 worker=0`, so nothing that
runs in a job can be exercised on a preview. trailmap#235 hit this:
`PushTestsController#deliver` waits its `delay` inside the web request (the
Rails twin calls `sleep`, holding one of Puma's three threads for up to
10 + 5 + 5 seconds) because `set(wait:)` on a job would never run there. That
is recorded as a decision in `rails/DEVIATIONS.md` ("waits a `delay` out
inside the request, in both apps"). Any real push feature (stored
subscriptions, a notification per event) belongs in a job and could not be
tried on a preview at all.

## Acceptance

- Decide whether a preview runs a worker, and for which jobs: the worker was
  turned off so a preview sends no mail and runs no recurring schedule against
  copied production data, so the answer needs a preview-safe queue
  configuration (no recurring tasks, mail still unconfigured), or a recorded
  "no".
- If yes: the delayed test push is a job in both apps, enqueued by one and
  runnable by the other, the in-request wait and its DEVIATIONS entry are
  deleted, and the page reports the push's arrival through the
  "Last push received" row.
