---
title: "bench rig: copy each pass's results back as it finishes"
status: in-progress
updated: 2026-12-22
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: 3
pr: trails#11707
claim: "2026-12-22T13:30:54Z"
assignee: "conduit-build-sh-generates-tzinfo-data"
blocked-by: null
closed-reason: null
---

## Context

scripts/bench/rig.sh copies results back once, with `scp` after the whole remote
script ends. The instance's self-shutdown (`RIG_MINUTES`, armed in
rig/user-data.sh) or a spot interruption that cuts a run short loses every
finished round: in trails#11636 a 10-round plain + 10-round cable calibration ran
past its shutdown and returned nothing, including the 10 plain rounds that had
finished (about $3.60 of rig time).

## Acceptance criteria

- [ ] rig.sh copies each `<pass>-<old>-<new>` directory back as soon as its paired.sh finishes (for example one ssh per pass and pair, each followed by scp)
- [ ] A run cut short by the shutdown keeps the results of every pass and pair that finished
- [ ] rig-teardown.sh still finds nothing left
