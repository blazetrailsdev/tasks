---
title: "Chat bench: paired runs, the AWS rig and an A/A calibration"
status: in-progress
updated: 2026-12-20
rfc: "0381-chat-request-path-benchmark"
cluster: baseline
packages: [examples, scripts]
deps: [chat-bench-cable-pass, chat-bench-rails-solid-baseline]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11636
claim: "2026-12-20T20:50:50Z"
assignee: "chat-bench-cable-pass-rig-run"
blocked-by: null
closed-reason: null
---

## Context

Boots of the same build differ by 10–20% in CPU per request, so conduit compares
only within a boot: `paired.sh` runs two builds at once and swaps cores each
round, and `rig.sh` creates and deletes a c7i.4xlarge. Its gates (+1.5% CPU, +3%
allocation) come from an A/A calibration on conduit and do not carry over.

## Acceptance criteria

- [ ] Chat has its own paired runner and rig scripts under `scripts/bench/chat/` (copied or written anew); nothing under `scripts/bench/conduit` is edited, moved or deleted
- [ ] The rig runs trails old against new, and trails against the Rails baseline, for both passes
- [ ] `APP=rails` works for both passes
- [ ] The k6 and worker cores of one side never overlap the other side's web core
- [ ] An A/A calibration of at least 10 rounds per pass is recorded in `scripts/bench/chat/README.md`, and the gate and warning thresholds come from it
- [ ] The hosted-runner spread of allocated bytes per request is measured too, since the release gate runs there
- [ ] `rig-teardown.sh` still finds nothing left after a run

## Notes

The rig costs AWS money. State the expected cost and get the operator's go-ahead before the calibration run.
