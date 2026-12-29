---
title: "Chat bench: run Redis beside the app, and measure either cable backend"
status: in-progress
updated: 2026-12-29
rfc: "0381-chat-request-path-benchmark"
cluster: workload
packages: [scripts, examples]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12008
claim: "2026-12-29T01:16:12Z"
assignee: "chat-bench-harness-runs-redis"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling, 2026-12-28: chat uses Redis for Action Cable and the cache, as upstream does. Jobs stay on Solid Queue. The benchmark follows chat.

This lands before chat's config changes, because the harness assumes Solid Cable: `scripts/bench/chat/cable.mjs:189` fails a run when it finds no polling interval, and nothing starts a Redis server. The release job also builds the previous release (`.github/workflows/release-perf.yml`), so for one release the old side is on Solid Cable and the new side on Redis.

The release job's `chat-alloc` gate fails above +2% allocated bytes per request or +3% live heap per socket (`scripts/bench/paired.mjs:7-9`, `scripts/bench/chat/README.md`). Swapping the cable and cache clients can move both, so that one release could fail, or hide a regression, because of the backend.

## Acceptance criteria

- [ ] `run.sh` starts a Redis server for the run with chat's settings, in its own unit off the web process's core, passes `REDIS_URL` to web and worker, and stops it on every exit path
- [ ] Each side of a paired run has its own Redis on its own port, empty at the start of every run
- [ ] Redis's CPU and peak memory are recorded as fields of their own, never added to the web process's
- [ ] The harness reads which cable backend the app under test uses. On Solid Cable it reports the polling interval as now; on Redis it has none and does not fail
- [ ] The record names the cable and cache backends, and the paired report says so when the two sides differ
- [ ] When the two sides' backends differ, `paired.mjs` is report-only for chat: a metric over its limit is a warning that names both backends, not a failure. A failed run, a crossed k6 threshold or a gated metric that was not measured still fails
- [ ] The gate applies again by itself once both sides run the same backends. Both cases are checked against made-up records, and conduit's gate is unchanged
- [ ] The hosted release job and the AWS rig install a pinned Redis version
- [ ] Both passes of chat as it is today, on the Solid stack, still complete with the same fields

## Notes

Nothing under `scripts/bench/conduit/` changes.
