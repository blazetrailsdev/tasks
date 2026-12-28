---
title: "Chat bench: move the Rails baseline to Redis, and record new figures"
status: ready
updated: 2026-12-28
rfc: "0381-chat-request-path-benchmark"
cluster: baseline
packages: [scripts]
deps: [chat-cable-and-cache-on-redis, chat-bench-harness-runs-redis]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling, 2026-12-28: chat uses Redis for Action Cable and the cache, as upstream does. Jobs stay on Solid Queue. The baseline follows chat, so both sides still run the same backends.

`scripts/bench/chat/rails/campfire-solid.patch` moves upstream v1.5.13 to Solid Cable, Solid Cache and Solid Queue. Upstream is on Redis already, so the cable and cache parts of the patch go away. The Solid Queue part, the Rails 8.1.4.1 pin and the replacements for 8.2 calls stay. The figures of 2026-12-22 in the RFC's Changelog, and the A/A calibration, were taken on Solid Cable and Solid Cache.

## Acceptance criteria

- [ ] The patch no longer changes upstream's cable or cache configuration, or adds the `solid_cable` and `solid_cache` gems and schemas; it is renamed to say what it does
- [ ] Reports name the baseline "Campfire on Redis and Solid Queue", with the Ruby and Rails versions; no script or README still calls it the Solid stack
- [ ] Both sides use the same Redis version and settings, and the smoke check and both passes complete with `APP=rails`
- [ ] Both passes of trails and the baseline, two rounds each on one rig boot, are recorded in the RFC's Changelog beside the 2026-12-22 figures, with the change of backend stated
- [ ] The A/A calibration is rerun for the cable pass and the release thresholds are updated from it, or the PR shows the old ones still hold

## Notes

The rig costs AWS money: state the expected cost and get the operator's go-ahead before the run.
