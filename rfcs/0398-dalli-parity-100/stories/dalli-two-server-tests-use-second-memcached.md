---
title: "dalli: run the two-server test arm against a second memcached"
status: in-progress
updated: 2026-12-26
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11873
claim: "2026-12-26T01:44:42Z"
assignee: "dalli-release-vivify-race-on-set-and-delete"
blocked-by: null
closed-reason: null
---

## Context

Upstream `with_one_and_two_servers` (vendor/dalli/v5.5.0/test/helper.rb:142-150) starts a second memcached for its two-server arm. The trails `withOneAndTwoServers` (packages/dalli/test/helper.ts, added in trails#11701) uses `localhost` and `127.0.0.1` on one memcached, so a key routed to the wrong server is still found. The CI job that runs packages/dalli/test/integration starts one `memcached` service and sets `MEMCACHE_SERVERS: localhost:11211` (.github/workflows/ci.yml:1878-1891).

Converged shape: the job runs two memcached services, and the two-server arm uses one entry of `MEMCACHE_SERVERS` for each. Found in the review of trails#11701.

## Acceptance criteria

- [ ] The CI job that runs the dalli integration tests provides two separate memcached instances.
- [ ] The two-server arm of `withOneAndTwoServers` uses both, and the helper's other callers, which read only the first `MEMCACHE_SERVERS` entry or the whole list, still pass.
