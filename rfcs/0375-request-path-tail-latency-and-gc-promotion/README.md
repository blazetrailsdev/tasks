---
rfc: "0375-request-path-tail-latency-and-gc-promotion"
title: "Request-path tail latency, GC promotion and the CPU sites RFC 0271 left"
status: active
created: 2026-12-11
updated: 2026-12-11
owner: "@deanmarano"
packages:
  - "activerecord"
  - "activesupport"
  - "actionpack"
  - "ruby-compat"
  - "rackup"
  - "examples"
clusters:
  - gc-promotion
  - request-path-cpu
  - harness
---

# RFC 0375 — Request-path tail latency, GC promotion and the CPU sites RFC 0271 left

## Summary

RFC 0271 brought trails' CPU per request on the conduit example to or below the
Rails submission's, and allocation to 236 KB per request. trails#11232 then
released the four old-space holders that kept a finished request alive. What
remains is about 12 KB promoted per request with no known holder, a p99 still
above Rails', and two CPU sites over 1% that 0271 measured but did not finish.
This RFC takes over those stories with targets of its own.

## Motivation

All figures are after trails#11232, on a c7i.4xlarge with the server on one
core, at 4,000 users of the challenge's `bench/load.js`:

| Source                                   | Side                | p99      | Promoted per request | GC busy  |
| ---------------------------------------- | ------------------- | -------- | -------------------- | -------- |
| RFC 0271 Changelog, 2026-12-07, one boot | Rails 8.1.4 + YJIT  | 33–37 ms | —                    | —        |
| same boot                                | trails `3969b3dc67` | 61–69 ms | —                    | 4.7–4.8% |
| trails#11247, 2026-12-07, own boot       | trails main         | 64.0 ms  | 12.3 KB              | —        |

`3969b3dc67` is trails#11232's branch. It also held a `_plainDataClone` change
that was reverted before merge. main's p99 has no Rails figure from the same
boot; set against the 2026-12-07 Rails figure it is about 1.8×.

- About 12 KB per request is promoted at any concurrency (12.1 KB at 600 users,
  12.3 KB at 4,000), with no old-to-new slot holder in a remembered-set dump
  (`request-promotes-eleven-kb-with-no-slot-holder`).
- The feed mix creates about 182 promises per request, and `runMicrotasks` is
  about 2% of busy CPU (`request-path-settles-synchronous-work-without-a-promise`).
- `rbObjClone` under `Relation#clone` is estimated at about 1.1% of busy CPU
  after trails#11274, from a local benchmark; no rig pass has measured it
  (`relation-clone-rig-pass-and-own-getter-probe`).

## Design

One story per retainer or cost, as in RFC 0271. Each keeps the Rails behaviour
and citation, changes only how often work is done, and states its measurement
before and after. Local `--trace-gc-nvp` runs on the conduit feed mix are enough
to find and release a retainer. `rebench-tail-latency-on-one-boot` measures the
Verification targets on the rig.

`release-perf-rig-assumes-an-oidc-role` replaces the rig job's static AWS keys
with an assumed OIDC role. It is credential hygiene only: rig passes are already
dispatched through `release-perf.yml`, and no story waits on it.

## Non-goals

- **Statement reuse for unpreparable queries** (better-sqlite3 `prepare`, about
  8.5% of CPU). It is a Rails deviation and waits on the operator's ruling
  recorded in the `request-path-performance` RFC.
- **New CPU sites.** This RFC finishes the two sites over 1% that RFC 0271
  measured. A new CPU site belongs to a new profile.
- **Cluster mode and other workloads** (rendered views, Postgres). They need
  separate RFCs.

## Alternatives considered

- **Keep the stories in RFC 0271.** 0271's Verification targets are met. Its
  remaining stories needed targets of their own.

## Rollout

1. In any order: `request-promotes-eleven-kb-with-no-slot-holder`,
   `request-path-settles-synchronous-work-without-a-promise`,
   `query-cache-store-clear-spells-map-clear`,
   `relation-clone-rig-pass-and-own-getter-probe`,
   `release-perf-rig-assumes-an-oidc-role`.
2. `rebench-tail-latency-on-one-boot`, after the promotion and promise stories. It does not wait on the two operator-blocked stories (`query-cache-store-clear-spells-map-clear`, `relation-clone-rig-pass-and-own-getter-probe`): no target depends on them.

## Verification

Measured by `rebench-tail-latency-on-one-boot`: one rig boot, trails main against
the Rails submission, at 4,000 users.

- p99 is **at most 1.5× Rails'** on that boot. The current figure is about 1.8×,
  so the target asks the promotion and promise work to show up in the tail. If
  the retainer cannot be released, the 1.5× target is dropped, and the RFC records
  the p99 reached and why the bytes stay.
- Promotion is **6 KB per request or less** (half of today's 12.3 KB), measured
  as trails#11247 did, or each remaining contributor is named, with its Rails
  counterpart and the reason it stays.
- CPU per request stays at or below Rails'.

## Open questions

None open at the RFC level. Whether the `QueryCache::Store` delete-by-key loop is
a permanent V8 limit is deferred to `query-cache-store-clear-spells-map-clear`,
which closes `PERMANENT:` on an operator ruling. No Verification target depends
on that ruling: the story's own bar is only that promotion does not rise.

## Changelog

- 2026-12-11: initial RFC, taking five open stories from RFC 0271.
