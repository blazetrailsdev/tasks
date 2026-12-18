---
title: "Chat bench: run.sh for the HTTP mix, with the CPU and allocation passes"
status: in-progress
updated: 2026-12-18
rfc: "0381-chat-request-path-benchmark"
cluster: workload
packages: [examples, scripts]
deps: [chat-bench-http-workload]
deps-rfc: []
est-loc: 500
priority: 1
pr: trails#11561
claim: "2026-12-18T20:29:05Z"
assignee: "chat-bench-http-harness"
blocked-by: null
closed-reason: null
---

## Context

`scripts/bench/conduit/run.sh` pins the server, warms up, measures and writes
`record.json` and `report.md`. The profilers beside it (`prof-hooks.mjs`,
`alloc-hook.mjs`, `cpu-profile.mjs`, `heap-profile.mjs`, `summarize.mjs`,
`report.mjs`) are mostly not about conduit. Conduit's harness must keep working
during the overlap, and then be deletable.

## Acceptance criteria

- [ ] App-neutral files move to `scripts/bench/` and both harnesses use them; nothing chat needs stays under `scripts/bench/conduit`
- [ ] `scripts/bench/chat/run.sh` supports `PASS=plain`, `cpu` and `alloc`, with the same record fields as conduit
- [ ] The Solid Queue worker runs in its own unit off the web process's core, and its CPU is a separate field
- [ ] `record.json` names the app and the pass; a record with no app field is read as conduit
- [ ] A conduit run before and after the move writes the same record fields
- [ ] `scripts/bench/chat/README.md` documents each pass as one command
