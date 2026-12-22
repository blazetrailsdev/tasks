---
title: "Cable memory per socket is up since v0.1.0-alpha0.16"
status: closed
updated: 2026-12-22
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 4
pr: trails#11707
claim: "2026-12-22T13:30:54Z"
assignee: "conduit-build-sh-generates-tzinfo-data"
blocked-by: null
closed-reason: "FALSIFIED: no rise in cable memory per socket since v0.1.0-alpha0.16. Live heap per socket after a forced GC is 135 KB on both builds: +0.18% over 10 hosted rounds and +0.54% over 4 rounds on one rig boot (2026-12-22); memory_bytes_per_socket, read after a GC, is -8.9% hosted and -17.9% on the rig. The earlier +24 to +41% measured heap growth from an unsettled baseline: main's web process starts about 6 MB smaller, so it read as growing more. trails#11707 makes the pass collect garbage first and records heap_bytes_per_socket."
---

## Context

The hosted `chat-alloc` job's cable pass reads more web memory per socket on trails
`main` than on `v0.1.0-alpha0.16`, in every round so far. The difference is
`memory_bytes_per_socket` in `scripts/bench/chat/cable.mjs`:

| Dispatched run | Rounds            |
| -------------- | ----------------- |
| 50943296969    | +27.6% and +32.6% |
| 50954017746    | +23.9% and +40.7% |
| 50963946703    | +40.2% and +30.2% |

An A/A on the AWS rig swings −15 to +19% in one round and averages +2.9%
(`scripts/bench/chat/README.md`), and the hosted runner has no A/A for this pass yet
(`chat-release-perf-hosted-calibration`). Six rounds in one direction make a regression
likely, not proven. trails still uses less than half of Rails' memory per socket on the
rig (about 194 KB against 432 KB). CPU per delivery was also up, 4.6% and 7.7%, in the
second run.

## Acceptance criteria

- [ ] A paired cable pass of `v0.1.0-alpha0.16` against `main` with enough rounds to clear the A/A noise confirms or rejects the rise
- [ ] If it is real, the commit or the retained objects behind it are named, with the Rails counterpart's behavior
- [ ] It is fixed, or a story is filed against the package that holds the cause; if it is noise, this story closes `FALSIFIED:` with the figures
