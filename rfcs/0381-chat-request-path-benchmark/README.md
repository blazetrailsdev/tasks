---
rfc: "0381-chat-request-path-benchmark"
title: "Benchmark the chat app beside conduit"
status: closed
created: 2026-12-13
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - "examples"
  - "scripts"
clusters:
  - workload
  - baseline
  - cutover
---

# RFC 0381 — Benchmark the chat app beside conduit

## Summary

Add `examples/chat`, the Campfire port from RFC 0262, as a second app trails'
performance is measured on, beside conduit. The chat benchmark has two passes, an
HTTP mix and an Action Cable fan-out, and compares trails with upstream Campfire
running on the same cable, cache and queue backends as chat. This RFC does not remove or alter the conduit
benchmark: its harness, workflows, gate and history stay as they are.

## Motivation

`examples/conduit` is an API app: JSON over HTTP, three models, one SQLite file.
RFCs 0241 and 0271 brought its CPU per request to Rails' level (1,185 µs against
1,193 µs, `scripts/bench/conduit/README.md`). It never renders a view and never
opens a WebSocket, so it cannot show what those cost, and RFC 0375 lists rendered
views as needing a separate RFC.

The chat app exercises Action View, Action Text, fragment caching, Turbo Streams,
Action Cable, Active Job and Active Storage, and upstream is a real Rails app to
compare with.

Today conduit drives:

- `.github/workflows/perf.yml`: the daily run, appended to `perf/history.jsonl` on the `perf-data` branch.
- `.github/workflows/release-perf.yml`: on each `v*` tag, an allocation gate on a hosted runner and paired rounds on an AWS rig.
- `scripts/bench/conduit/`: the harness, profilers, paired runner and rig scripts.

## Design

### Two passes

- **HTTP mix.** k6 drives the room page, message paging, posting a message and
  search. It reports what conduit reports: CPU, allocated bytes and promoted bytes
  per request, p95, p99 and RSS.
- **Cable.** Based on Campfire's `test/performance/chatter.js`: many `/cable`
  sockets subscribe, then messages are posted. It reports delivery latency,
  delivered against expected messages, CPU per delivery and memory per socket.

They are separate runs, so a regression can be placed. Posting appears in both:
the HTTP mix measures the request, the cable pass the fan-out.

### Process layout

The web process runs alone on its pinned core, as in the conduit harness. The
Solid Queue worker runs in its own unit on another core, with its CPU reported
separately. Both sides use one web process and the same seed.

### Rails baseline on chat's backends

The baseline runs the backends chat runs, so the comparison measures the
frameworks. Upstream Campfire v1.5.13 uses Redis and Resque. Chat moves its cable
and cache to Redis and keeps jobs on Solid Queue (operator ruling, 2026-12-28; RFC
0262), so the baseline is upstream with a small checked-in patch that replaces
Resque with Solid Queue. Reports call it "Campfire on Redis and Solid Queue",
never stock Campfire. Until `chat-bench-rails-baseline-on-redis` lands, the patch
also moves the cable and the cache to Solid Cable and Solid Cache, and reports say
"Campfire on the Solid stack"; every figure before then was taken that way.

Redis runs in its own unit off the measured core, and its CPU is reported
separately.

Upstream runs Rails `main` (8.2.0.alpha). trails targets Rails 8.1.4.1 and ports
no 8.2 code, so the patch pins the baseline to Rails 8.1.4.1 too. Where Campfire
calls an 8.2 API, `has_json` among them, the patch makes the same 8.1.4.1
replacement the trails port makes (`chat-account-settings-without-has-json` in
RFC 0262), so both sides run the same code on the same Rails version. Nothing is
backported from 8.2. When trails moves to a new Rails release, the baseline moves
with it.

### Running beside conduit

Performance is measured on releases only. Chat is added to the release workflow
as a separate job, and the daily run (`perf.yml`) is removed for both benches
(operator ruling, 2026-12-20); this is the one change this RFC makes to conduit's
benchmark. Conduit's release job, records and release gate are unchanged, and
existing records on `perf-data` are kept. Chat's release check starts as
report-only, and gates once an A/A calibration has set its threshold. Chat records
carry the app's name; a record with no app field is conduit's.

Chat's harness lives under `scripts/bench/chat/`. Code it shares with conduit is
copied or shared without changing what conduit runs or records; apart from the
daily run, nothing under `scripts/bench/conduit/` or `examples/conduit/` is edited, moved or
deleted by this RFC.

## Non-goals

- **Removing or altering the conduit benchmark.** Its harness, workflow jobs, release gate and `perf-data` history stay as they are (operator ruling, 2026-12-20).
- **Changing RFC 0375.** Its targets are conduit figures and it finishes on conduit.
- **Fixing what the benchmark finds.** `chat-bench-first-profile` files the stories.
- **Stock Campfire on Resque.** It would mix the queue difference into every figure.
- **Upload, video and push delivery load.** They measure libvips, ffmpeg and remote services.
- **Cluster mode and Postgres.** One process on SQLite, as conduit is measured.

## Alternatives considered

- **HTTP mix only:** leaves Action Cable, the center of a chat app, unmeasured.
- **One combined run:** realistic, but noisy, and a regression cannot be placed.
- **Replacing conduit with chat:** rejected on 2026-12-20; conduit stays as the API-only benchmark.
- **Stories in RFC 0262 or 0375:** 0262 is the port, and 0375 is fixes with targets of their own.

## Rollout

1. Workload: `chat-bench-seed-and-boot`, then `chat-bench-http-workload`, `chat-bench-http-harness`, `chat-bench-cable-pass`.
2. Baseline, alongside phase 1 once the seed exists: `chat-bench-rails-solid-baseline`; then `chat-bench-paired-rig-and-calibration` and `chat-bench-first-profile`.
3. Workflows: `chat-bench-daily-and-release-workflows` (release only; the daily run is removed).
4. Redis: `chat-bench-harness-runs-redis`, then `chat-cable-and-cache-on-redis`
   (RFC 0262), then `chat-bench-rails-baseline-on-redis`.

## Verification

- Both passes run with one command each, for trails and for the Rails baseline, on one rig boot.
- An A/A calibration of at least 10 rounds is recorded, and the release gate's threshold comes from it.
- Each `v*` release records chat's HTTP and cable results beside conduit's.
- No scheduled perf run remains; conduit's harness, release job, gate and record fields are otherwise unchanged by this RFC.
- The first profile's trails and Rails figures are in this RFC's Changelog, with a story for every framework site over 1% of busy CPU.

## Open questions

None open. The operator ruled on 2026-12-13 on the workload, the baseline, the
overlap and the RFC boundary, and on 2026-12-20 that conduit is kept, not retired. Performance targets for chat are deferred to the
RFC that follows `chat-bench-first-profile`, since no figure exists yet.

## Changelog

- 2026-12-13: initial RFC
- 2026-12-15: the baseline is pinned to Rails 8.1.4.1, trails' target. It
  carries no 8.2 code: Campfire's 8.2 calls get the same 8.1.4.1 replacements as
  the trails port
- 2026-12-20: conduit is no longer retired. This RFC adds chat beside conduit and
  does not remove or alter the conduit benchmark; `retire-conduit-bench-harness`
  is closed. Performance runs on releases only: the daily run is removed for
  both benches
- 2026-12-22: the first profile (`chat-bench-first-profile`). One c7i.4xlarge boot,
  trails `fd602ef16f` beside Campfire on the Solid stack, two rounds of each pass.
  Plain, 25 users: web CPU per request 143 and 155 ms against 79 and 72 ms (1.97×),
  p95 7.1 and 7.1 s against 4.5 and 3.8 s. Cable, 100 sockets: web CPU per delivery
  805 and 788 µs against 641 and 614 µs (1.27×), delivery p95 156 and 135 ms against
  173 and 171 ms, memory per socket 195 and 193 KB against 415 and 450 KB.
  CPU by package: `ruby-compat` 19.8%, `sqlite3` 14.6%, `activesupport` 9.2%,
  `activerecord` 8.3%, `node:internal` 8.2%, `actionview` 6.7%, `nokogiri` 5.4%,
  garbage collection 5.1%, `actionpack` 4.6%, the app 3.3%, `i18n` 2.0%.
  Top self-time functions: SQLite's first row 9.3%, later rows 3.2%, zlib 2.3%,
  microtasks 1.7%, `prepareStatement` 1.1%, `Hmac` 1.0%, `rbObjDup` 1.0%.
  Allocation, 51 MB per request: `ruby-compat` 28.4%, `actionview` 8.7%,
  `activesupport` 8.1%, `nokogiri` 6.8%, `activerecord` 5.1%; top functions
  `packUnpackInternal` 12.5%, iterator `next` 3.6%, `isBlank` 3.1%, `join` 2.8%,
  `rbObjDup` 2.0%.
  Each framework site over 1% has a story, or its reason for staying, in the
  `chat-request-path-cost` RFC, which also proposes chat's targets
- 2026-12-28: chat's cable and cache move to Redis (RFC 0262), and the harness and
  the Rails baseline follow. Figures before the move are not comparable with those after
- 2026-12-29: the Rails baseline runs on Redis and Solid Queue, as chat does (trails#12029).
  Trails `ef36cfc038` beside it on one c7i.4xlarge boot, two rounds of each pass. The change of
  backend is not the only one since 2026-12-22: the plain pass now sends 601 fixed requests at
  2 users instead of 25 users for a set time, and both builds are newer. Compare the ratios, not
  the absolute figures.

  | metric                             | 2026-12-22, Solid Cable and Cache | 2026-12-29, Redis            |
  | ---------------------------------- | --------------------------------- | ---------------------------- |
  | web CPU per request, trails        | 143, 155 ms (169 ms at 2 users)   | 127, 126 ms                  |
  | web CPU per request, Rails         | 79, 72 ms (79 ms at 2 users)      | 80, 80 ms                    |
  | ratio                              | 1.97× (2.1× at 2 users)           | 1.58×                        |
  | p95, trails against Rails          | 7.1, 7.1 s against 4.5, 3.8 s     | 633, 628 against 374, 372 ms |
  | web CPU per delivery, trails       | 805, 788 µs                       | 820, 807 µs                  |
  | web CPU per delivery, Rails        | 641, 614 µs                       | 668, 638 µs                  |
  | ratio                              | 1.27×                             | 1.25×                        |
  | delivery p95, trails against Rails | 156, 135 against 173, 171 ms      | 97, 94 against 74, 69 ms     |
  | memory per socket, trails          | 195, 193 KB                       | 110, 118 KB                  |
  | memory per socket, Rails           | 415, 450 KB                       | 300, 306 KB                  |

  Trails delivered sooner than Rails on Solid Cable and delivers later on Redis. The A/A
  calibrations on Redis, and the limits set from them, are in `scripts/bench/chat/README.md`

- 2026-12-29: why trails delivers later than Rails on Redis (trails#12041). Ten paired rounds at
  100 sockets on one c7i.4xlarge boot, trails `49f7e94eb6` against Campfire, means; the harness
  now times each stage of a delivery for both apps:

  | p50                                              | trails  | Rails   |
  | ------------------------------------------------ | ------- | ------- |
  | delivery                                         | 60.1 ms | 44.4 ms |
  | post sent to publish (the request)               | 43.6 ms | 26.5 ms |
  | publish to first socket (the listener)           | 7.1 ms  | 3.0 ms  |
  | first to last socket (decode, encode and writes) | 14.9 ms | 28.1 ms |

  Delivery p95 is 94.8 against 68.8 ms, and web CPU per delivery 765 against 632 µs. The gap is
  the post request, not Action Cable: trails fans out in half the time. Of the 7 ms before the
  first socket, a CPU profile puts 0.8 ms in the listener and the worker pool. The rest is the
  same request finishing (Active Record, the unread job, the response) on Node's one thread,
  where Rails' listener has a thread of its own. The adapter does no more than Rails' methods, so
  nothing in it was converged.

  Busy time of the web core while posts are handled, by the same profile: the post request 62%
  (SQLite is 13% of the whole), decoding, encoding and dispatch for each subscriber 21%, socket
  writes 5%, garbage collection 2%, the cache's Redis client 2%, the listener 1%, the thread pool
  1%. Publishing is too short to sample.

  `JSON.parse`, the largest cost per delivery, is 3.4 times faster on a rendered message
  (trails#12041). The others over 1% have stories: `association-scope-cost-per-chat-post`,
  `chat-message-actions-partial-form-cost`, `json-encode-cost-per-cable-delivery` and
  `executor-run-cost-per-cable-delivery`. SQLite's own time was compared with Rails' statement by
  statement in `chat-sqlite-statements-match-rails` (RFC 0404)

- 2026-12-29: saturation on Redis, same boot, two rounds a count. Campfire still saturates between
  300 and 600 sockets (p50 87 ms, then 2.0 s) and trails between 600 and 900 (109 ms, then 1.2 s),
  so the default of 100 stays
