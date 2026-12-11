---
rfc: "0271-request-path-performance-second-profile"
title: "Request-path performance: hot spots from the 2026-12-02 profile"
status: active
created: 2026-12-02
updated: 2026-12-02
owner: "@deanmarano"
packages:
  - "sqlite3"
  - "ruby-compat"
  - "activesupport"
  - "activerecord"
  - "actionpack"
  - "activemodel"
  - "examples"
  - "rackup"
  - "trailties"
  - "website"
  - "scripts"
clusters:
  - sqlite-driver
  - framework
  - harness
  - cluster-mode
priority: 3
---

# RFC 0271 — Request-path performance: hot spots from the 2026-12-02 profile

## Summary

A re-run of the $12 Server Challenge harness on 2026-12-02 puts trails main at
about 1,410 µs of CPU per request against 1,269 µs for the Rails submission on
one rig, and about 8% above trails' own 2026-11-16 baseline. This RFC has one
story per hot spot the profile found, one that checks the profiling scripts in,
and one re-bench. It follows the closed `request-path-performance` RFC (0241)
and reuses its slim harness.

## Motivation

Measured on one c7i.xlarge, Ubuntu 24.04, with the server in a cgroup pinned to
one CPU and capped at 2 GB, and k6 on two other CPUs. Each pass is a 30 s
warm-up at 1,000 users, then 2 minutes at 4,000 users of the challenge's
`bench/load.js` (challenge repo at `917f5a82`), from a fresh copy of the seed.
trails passed the 42-check `test/test.sh` first.

|                                               | CPU µs/req    | p95    | p99       | peak memory |
| --------------------------------------------- | ------------- | ------ | --------- | ----------- |
| Rails 8.1.4, Ruby 4.0.5 + YJIT, Puma 8.0.2    | 1,267 / 1,271 | 8–9 ms | 24 ms     | 242–253 MB  |
| trails main `f8fb864232`                      | 1,419 / 1,397 | 16 ms  | 99–104 ms | 574 MB      |
| trails `8dc7d65058` (the 2026-11-16 baseline) | 1,301         | 18 ms  | 154 ms    | 627 MB      |
| trails main, cluster mode, 1 worker           | 1,485         | 19 ms  | 103 ms    | 777 MB      |
| trails main, cluster mode, 2 workers          | 1,636         | 23 ms  | 91 ms     | 1,076 MB    |

- CPU per request is about 8% above the baseline commit. The profile points at
  the `@blazetrails/sqlite3` driver layer, which did not exist at the baseline.
  The regression was not bisected.
- Major GC pauses fell from 44 ms average (57 ms at most) to 14 ms (30 ms),
  which is the p99 gain. Scavenges are now most of the GC time: about 9.5 ms
  each, 3.4 s over the run.
- Allocation is about 309 KB per request, against 267 KB on 2026-11-16.
- Cluster mode on one CPU costs CPU and memory and does not move the tail.
- Puma needs `LimitNOFILE=65536` on the systemd unit at 4,000 users; without it
  the Rails pass fails with `EMFILE`.

Hot spots, in shares of busy CPU (`--cpu-prof`, 250 µs interval) and of
allocated bytes (sampling heap profile over the whole 2-minute run, objects
collected by GC included):

| Site                                                   | CPU        | Allocation      | Story                                                         |
| ------------------------------------------------------ | ---------- | --------------- | ------------------------------------------------------------- |
| `stmt.columns()` on every column accessor              | 3.75%      | about 9 KB/req  | `sqlite3-statement-metadata-reads-columns-once`               |
| `statementTail` per prepare, bind-index scans per step | about 2%   | about 11 KB/req | `sqlite3-prepare-and-bind-scan-sql-once`                      |
| `_plainDataClone` under `Relation#clone`               | 2.85%      | 29 KB/req       | `plain-data-clone-without-per-key-descriptors`                |
| `kernelCatch` in the callbacks terminator              | about 0.5% | 12.5 KB/req     | `callbacks-terminator-catch-without-context-copy`             |
| `loadSerializedAttributes` per loaded record           | 0.8%       | 16.8 KB/req     | `serialized-attribute-load-skips-models-without-async-coders` |
| Four sites at about half a percent each                | about 1.7% | about 2 KB/req  | `triage-half-percent-request-path-costs`                      |

ruby-compat as a whole is 19% of busy CPU and 17% of allocated bytes, spread
thin: outside the rows above and `rbObjRespondTo`, no function is over 1%.

Hot spots this profile confirms that already have a story elsewhere, and are
not duplicated here:

- `rbObjRespondTo`, 2.0% of CPU, called from `BroadcastLogger`,
  `toSqlAndBinds`, `LookupContext` and `LogSubscriber#logger`:
  `respond-to-resolves-through-one-method-entry-lookup` (the
  `ruby-compat-dispatch-cost-and-structure-guards` RFC).
- Attribute reads in `asJson`, about 1.1% of CPU and 6 KB/req through
  `fetchValue`, `fetch`, `hashAref` and `hasKey`:
  `hash-block-marker-and-own-method-probe-cost-a-quarter-of-attribute-reads`
  and `attribute-reads-pay-basic-obj-respond-to-and-call-super` (the
  `ruby-compat-surfaced-deviations` RFC).
- A fresh native `prepare` for the unpreparable feed query, 6.1% of CPU: the
  statement-reuse proposal in the `request-path-performance` RFC, which still
  awaits the operator's ruling.

## Design

One story per measured hot spot. Each keeps the observable behaviour and the
Rails, gem or MRI citation of the code it changes, and changes only how often
work is done or how it is represented. A declaration that exists only for the
hot path carries `@perf <measurement> — PERMANENT` (trails `CLAUDE.md`,
"Speed").

Each story pastes a before and after. A story whose site can be isolated uses a
plain-node microbenchmark against the built `dist`, outside vitest. The share of
request CPU is re-measured once, by `rebench-after-second-profile-fixes`.

`twelve-dollar-profile-passes-and-analysis-are-checked-in` moves the CPU and
allocation passes and the scripts that turn a profile into the tables above
into `examples/twelve-dollar-server/bench/`, beside the plain pass `run.sh`
already runs. With that, a profile run is one command on a prepared rig and its
output is a markdown report.

## Non-goals

- **Statement reuse for unpreparable queries.** It is a deviation from Rails
  and waits on the ruling recorded in the `request-path-performance` RFC.
- **Cluster mode for the challenge.** Measured above: on one CPU it is slower.
- **Changing the example application to win the benchmark.** As in the
  `request-path-performance` RFC.
- **Running the profile from a trailmap background job.** It needs cloud
  credentials on the trailmap host and a decision about who pays for the rig.
  It can follow once the scripts are checked in.

## Alternatives considered

- **Reopen the `request-path-performance` RFC.** Its Verification section and
  phases describe the November profile; a new RFC keeps each profile's numbers
  beside the stories they produced.
- **File the ruby-compat rows under the dispatch-cost RFC.** `_plainDataClone`
  and `kernelCatch` are not dispatch, and the request-path share is what
  justifies them, so they stay with the profile that measured them.

## Rollout

1. In any order: `sqlite3-statement-metadata-reads-columns-once`,
   `sqlite3-prepare-and-bind-scan-sql-once`,
   `plain-data-clone-without-per-key-descriptors`,
   `callbacks-terminator-catch-without-context-copy`,
   `serialized-attribute-load-skips-models-without-async-coders`,
   `triage-half-percent-request-path-costs`,
   `twelve-dollar-profile-passes-and-analysis-are-checked-in`.
2. `rebench-after-second-profile-fixes`.

## Verification

On one rig, against the same Rails submission and with the harness above:

- trails main costs **1,270 µs of CPU per request or less**, which is Rails'
  figure.
- Allocation is **250 KB per request or less**, from 309 KB.

## Open questions

None. The statement-reuse ruling is out of scope here by Non-goals.

## Changelog

- 2026-12-02: initial RFC
- 2026-12-06: re-bench after the second-profile fixes
  (`rebench-after-second-profile-fixes`). One c7i.4xlarge, solo plain passes,
  4,000 users for 3 minutes, two passes per side; Rails and main on one boot,
  `f8fb864232` on a second. All passes 0% errors, same req/s (fixed by the
  load script).

  |                          | CPU µs/req    | p99      | GC busy  | peak RSS   |
  | ------------------------ | ------------- | -------- | -------- | ---------- |
  | Rails 8.1.4 + YJIT, Puma | 1,270 / 1,291 | 24–26 ms | —        | 259–267 MB |
  | trails main `6f858b2608` | 1,229 / 1,246 | 79–88 ms | 7.4–7.6% | 334–341 MB |
  | trails `f8fb864232`      | 1,224 / 1,235 | 67–74 ms | 6.0–6.1% | 562–567 MB |

  Both Verification targets are met: main is at or below Rails' CPU per
  request, and allocates 236 KB per request. Site shares of busy CPU on main,
  before → after: `stmt.columns()` 3.75% → 0.95%; `statementTail` and
  bind-index scans about 2% → 0.1%; `loadSerializedAttributes` 0.8% → under
  0.1%; `_plainDataClone` 2.85% → 3.7%. better-sqlite3 `prepare` is 9.4% and
  stays out of scope by Non-goals. Main scavenges every ~285 ms against
  ~430 ms at `f8fb864232`; per-scavenge growth and p99 after
  `request-graph-outlives-a-scavenge-interval` are still to record.

- 2026-12-07: CPU per request below Rails, and the request graph released
  (`conduit-cpu-per-request-below-rails`, `request-graph-outlives-a-scavenge-interval`,
  `rebench-after-second-profile-fixes`). One c7i.4xlarge boot, two plain passes
  per side at 4,000 users, 0% errors.

  |                          | CPU µs/req    | p99        | GC busy  | peak RSS   |
  | ------------------------ | ------------- | ---------- | -------- | ---------- |
  | Rails 8.1.4 + YJIT, Puma | 1,424 / 1,482 | 33–37 ms   | —        | 273–279 MB |
  | trails main `6396394f5a` | 1,344 / 1,298 | 105–117 ms | 7.5–7.6% | 356–363 MB |
  | trails `3969b3dc67`      | 1,172 / 1,204 | 61–69 ms   | 4.7–4.8% | 344–354 MB |

  `3969b3dc67` held a descriptor-reading `_plainDataClone`, reverted in
  trails#11232 for allocating 2 KB more per clone, so these branch figures
  include it; a pass of the shipped code is pending. On them the branch is
  16–19% below Rails on CPU per request.
  `paired.sh` (3 rounds, 200 users, old = main): CPU −7.1%, p99 −7.1%,
  anonymous RSS −11.2%. Sites converged, busy share on main → branch:
  `_chainEntry` 1.2% → 1.00% and `rbCallSuper` 1.0% → 0.66% (memoized
  super-slot walk and respond_to miss); `runMicrotasks` 2.2% → 2.01% (monitor
  and SQLite3 `perform_query` settle synchronously, 200 → 182 promises per
  request). The finished request was held by four dead old-space hosts of
  old-to-new slots (`BroadcastLogger#dispatch`'s once-wrapper, the obsolete
  tables `Map#clear` leaves on `ExecutionContext` and the query cache `Store`,
  and the per-call `stripThenable` handler); released, mean scavenge falls
  6.7 → 3.8 ms and mark-compacts 59 → 33 per run at an unchanged ~250 ms
  scavenge interval. Locally, promotion is 25 → 11.7 KB per feed request.
  Byte growth per scavenge at 4,000 users is not recorded: the `--trace-gc`
  pass did not start, since Node refuses the flag in `NODE_OPTIONS`.
  Remaining sites over 1%: better-sqlite3 `prepare` 8.51% (Non-goal), the
  engine's native step 8.3% and the socket write `writeUtf8String` 2.98%
  (native, as in Rails), `_plainDataClone` (about 2%, `plain-data-clone-under-one-percent`), and
  `runMicrotasks`, filed as
  `request-path-settles-synchronous-work-without-a-promise`.

- 2026-12-11: sunset. Both Verification targets were met on main
  `6f858b2608` on 2026-12-06 (1,229–1,246 µs of CPU per request against
  Rails' 1,270–1,291; 236 KB allocated per request).
  `rebench-after-second-profile-fixes` is done on those figures and on the
  trails#11247 promotion pass. `request-graph-outlives-a-scavenge-interval` is
  done by trails#11232, which named and released the four holders.
  `conduit-cpu-per-request-below-rails` is closed short of its bar. Its "10%
  below Rails" was reached only by the `3969b3dc67` branch (16–19% below), which
  held a `_plainDataClone` change that was reverted before merge. Shipped main
  measured 3–4% below, and two added sites over 1% remain (`Relation#clone`,
  `runMicrotasks`). Those sites move to the
  `request-path-tail-latency-and-gc-promotion` RFC.
  `callbacks-catch-frame-request-profile-measurement` is closed as a duplicate of
  `callbacks-catch-frame-per-run-callbacks-measurement` (trails#11177). Five open
  stories (promotion, promises, `Relation#clone`, the query cache clear, and the
  rig's OIDC role) move to the new RFC.
