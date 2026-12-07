---
title: "Name what promotes 11.7 KB per request with no old-to-new holder"
status: draft
updated: 2026-12-07
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps:
  - conduit-cpu-per-request-below-rails
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11232 released four dead old-space holders of old-to-new slots that kept each finished
request's graph alive (`request-graph-outlives-a-scavenge-interval`). Promotion on the conduit feed
mix fell from 25 to 11.7 KB per request. What remains does not show as an old-to-new slot host in a
remembered-set dump. Measured locally with `--trace-gc-nvp`, one core, feed mix:

| users | scavenges | promoted per scavenge | promoted per request |
| ----- | --------- | --------------------- | -------------------- |
| 40    | 17        | 1.10 MB               | 11.6 KB              |
| 600   | 199       | 1.37 MB               | 11.7 KB              |

Promotion per request does not change with concurrency, so it is not requests caught in flight by
a scavenge: something retains about 11.7 KB per request.

## Acceptance criteria

- Name what retains the remaining bytes, with a retainer path from a heap snapshot taken between
  scavenges, or from the remembered-set dump extended to the old-generation allocation site.
- Release it at request end, or record why it stays, with its Rails counterpart.
- Promotion per request before and after, at 40 and 600 users.
