---
rfc: "0000-request-path-tail-latency-and-gc-promotion"
title: "Request-path tail latency and GC promotion"
status: active
created: 2026-12-11
updated: 2026-12-11
owner: "@deanmarano"
packages:
  - "activerecord"
  - "activesupport"
  - "ruby-compat"
  - "rackup"
  - "examples"
clusters:
  - gc-promotion
  - harness
---

# RFC — Request-path tail latency and GC promotion

## Summary

RFC 0271 brought trails' CPU per request on the conduit example to or below the
Rails submission's, and allocation to 236 KB per request. The tail did not
follow: p99 is about 3× Rails', and GC is 7.5% of busy time. This RFC takes over
0271's open stories on promotion, microtasks and the perf rig, with targets of
its own.

## Motivation

From RFC 0271's Changelog (one c7i.4xlarge, server on one core, 4,000 users of
the challenge's `bench/load.js`):

|                          | CPU µs/req    | p99        | GC busy  | peak RSS   |
| ------------------------ | ------------- | ---------- | -------- | ---------- |
| Rails 8.1.4 + YJIT, Puma | 1,424 / 1,482 | 33–37 ms   | —        | 273–279 MB |
| trails main `6396394f5a` | 1,344 / 1,298 | 105–117 ms | 7.5–7.6% | 356–363 MB |

- A finished request still promotes about 11.7 KB to old space, at any
  concurrency, with no old-to-new slot holder in a remembered-set dump
  (`request-promotes-eleven-kb-with-no-slot-holder`).
- The request path creates about 182 promises; `runMicrotasks` is about 2% of
  busy CPU (`request-path-settles-synchronous-work-without-a-promise`).
- Every rig measurement waits on the operator to start a machine by hand
  (`release-perf-rig-assumes-an-oidc-role`).

## Design

One story per retainer or cost, as in RFC 0271: each keeps the Rails behaviour
and citation, changes how often work is done, and states its measurement before
and after. Local `--trace-gc-nvp` runs on the conduit feed mix are enough to find
and release a retainer. The rig confirms the result.

## Non-goals

- **Statement reuse for unpreparable queries** (better-sqlite3 `prepare`, about
  8.5% of CPU): a Rails deviation awaiting the operator's ruling recorded in the
  `request-path-performance` RFC.
- **More CPU work for its own sake:** RFC 0271 met the CPU target. A CPU site
  belongs here only if it creates promotion or promises.
- **Cluster mode and other workloads** (rendered views, Postgres): separate RFCs.

## Alternatives considered

- **Keep the stories in RFC 0271.** Its Verification targets are met, and its
  remaining stories had a different goal.

## Rollout

1. `release-perf-rig-assumes-an-oidc-role`, so CI can dispatch rig passes.
2. In any order: `request-promotes-eleven-kb-with-no-slot-holder`,
   `request-path-settles-synchronous-work-without-a-promise`,
   `query-cache-store-clear-spells-map-clear`,
   `relation-clone-rig-pass-and-own-getter-probe`.
3. `request-graph-outlives-a-scavenge-interval`, which records the rig
   re-measurement.

## Verification

On one rig boot, against the Rails submission, at 4,000 users:

- p99 is **at most 2× Rails'**.
- Promotion is **under 1 KB per request** on the conduit feed mix
  (`--trace-gc-nvp`, 40 and 600 users locally).
- CPU per request stays at or below Rails'.

## Open questions

- `query-cache-store-clear-spells-map-clear` awaits an operator ruling: no
  `Map#clear` shape found keeps O(1) `size`/`shift` without old-space
  promotion.

## Changelog

- 2026-12-11: initial RFC, taking six open stories from RFC 0271.
