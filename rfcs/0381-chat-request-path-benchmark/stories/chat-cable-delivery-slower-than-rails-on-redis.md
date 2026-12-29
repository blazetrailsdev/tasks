---
title: "Chat delivers a broadcast later than Rails on Redis: find and converge the cost"
status: in-progress
updated: 2026-12-29
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12041
claim: "2026-12-29T21:46:34Z"
assignee: "chat-cable-delivery-slower-than-rails-on-redis"
blocked-by: null
closed-reason: null
---

## Context

On Redis, chat delivers a broadcast later than Campfire does. One c7i.4xlarge boot, 100 sockets, 100 messages at 5 a second, two rounds, trails `ef36cfc038` against Rails 8.1.4.1 (trails#12029):

| metric               | trails      | Rails       |
| -------------------- | ----------- | ----------- |
| delivery p50         | 62, 62 ms   | 46, 45 ms   |
| delivery p95         | 97, 94 ms   | 74, 69 ms   |
| delivery p99         | 166, 132 ms | 144, 111 ms |
| web CPU per delivery | 820, 807 µs | 668, 638 µs |

On Solid Cable (2026-12-22) trails' p95 was the lower one, 156 and 135 ms against 173 and 171 ms. The cause has not been looked for. A delivery is timed from when its post is sent, so it covers the request that creates the message as well as the broadcast. That request costs more CPU in trails, so the gap may not be in Action Cable at all.

Files on the path: `packages/actioncable/lib/subscription-adapter/redis.ts` (`broadcast`, line 34, and the listener) against `vendor/rails/v8.1.4.1/actioncable/lib/action_cable/subscription_adapter/redis.rb:28` (`broadcast`) and `:89` (`listen`).

One round of delivery p95 moves by 17% between two runs of one build on the rig (`scripts/bench/chat/README.md`), so the target needs several rounds.

## Acceptance criteria

- [ ] The gap is split between the post request, the publish, the listener and the write to the sockets, with a `CPU_PROF=1` cable profile, and the split is recorded in RFC 0381's Changelog
- [ ] Any place where trails' Action Cable path does more than the Rails methods above is converged to them
- [ ] Each cost outside Action Cable gets its own story, or an existing one is named
- [ ] A paired cable run of at least 10 rounds against Campfire records the new p50 and p95

## Notes

The rig costs AWS money: get the operator's go-ahead before the run. The runs in trails#12029 took 15 and 38 minutes.
