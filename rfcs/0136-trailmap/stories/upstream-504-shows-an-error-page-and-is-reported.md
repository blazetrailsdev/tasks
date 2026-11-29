---
title: "A stalled web process yields a trailmap error page and a logged record, not nginx's bare 504"
status: in-progress
updated: 2026-11-29
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trailmap#221
claim: "2026-11-29T15:28:27Z"
assignee: "image-runs-compiled-dist-without-tsx"
blocked-by: null
closed-reason: null
---

## Context

When the web process stops answering (the 2026-11-26 and 2026-11-28 wedges: rackup's 5-worker pool leaked by client disconnects, see `re-vendor-trails-for-rackup-client-disconnect-fix`), the request never reaches the middleware stack. `ShowExceptions`/`public/500.html` never render, and `config/initializers/error-reporting.ts` never reports anything to Bugsink. The browser gets nginx's bare `504 Gateway Time-out` after dokku's 60s `proxy_read_timeout`. In Rails behind nginx the outcome is the same, so the fix belongs at the proxy layer, not in the app.

Expected shape: a stall shows a trailmap-styled error page and is reported somewhere the team looks, the same way an exception is.

## Acceptance criteria

- nginx serves a static trailmap error page (same look as `public/500.html`) for 502/503/504 from the app upstream, through dokku's nginx template or `nginx.conf.sigil`, and the `nginx-sigil` CI job covers it.
- An upstream timeout or 5xx from nginx is written to a log of its own, so a 504 never goes unrecorded. Turning those lines into Bugsink events is `upstream-504-reported-to-bugsink`.
- docs/deploy.md "Detecting a hang" says where a 504 shows up.
- `rails/` gets the same page through its own nginx config, or the PR says why not.
