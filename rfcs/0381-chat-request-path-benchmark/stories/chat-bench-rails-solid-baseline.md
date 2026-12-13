---
title: "Chat bench: upstream Campfire on the Solid stack as the Rails baseline"
status: draft
updated: 2026-12-13
rfc: "0381-chat-request-path-benchmark"
cluster: baseline
packages: [examples, scripts]
deps: [chat-bench-http-workload]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Upstream v1.5.13 (`vendor/campfire/v1.5.13`) uses Redis for Action Cable and the
cache, and Resque for jobs. The port uses Solid Cable, Solid Cache and Solid
Queue. The operator ruled on 2026-12-13 that the baseline is upstream moved to
the Solid stack. Its Gemfile tracks Rails `main`, so the Rails commit must be pinned.

## Acceptance criteria

- [ ] A checked-in patch against v1.5.13 changes only the Gemfile, its lock, the cable, cache, queue and database configuration, and the Solid gems' schema files; it changes nothing under `app/`
- [ ] Solid settings (polling interval, cache size, worker threads) match `examples/chat`'s
- [ ] Install, build and start scripts apply the patch to a clean checkout, and fail if it does not apply
- [ ] Ruby runs with YJIT, Puma with one process, and its thread count is documented
- [ ] The baseline starts from the same seed as trails; a difference in schema or cookie signing is fixed in trails or recorded, not hidden by a second seed
- [ ] The smoke check and the HTTP mix pass unchanged against it
- [ ] Reports name it "Campfire on the Solid stack", with the Ruby version and the Rails commit
