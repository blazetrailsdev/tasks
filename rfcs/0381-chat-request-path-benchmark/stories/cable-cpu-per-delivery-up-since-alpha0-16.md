---
title: "cable-cpu-per-delivery-up-since-alpha0-16"
status: closed
updated: 2026-12-23
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 3
pr: null
claim: "2026-12-23T11:44:32Z"
assignee: "chat-plain-pass-counts-timed-out-requests"
blocked-by: null
closed-reason: "FALSIFIED: no rise in web CPU per cable delivery since v0.1.0-alpha0.16. Ten paired rounds against 59e0fdb734 on one c7i.4xlarge boot (2026-12-23) average -0.02% at 100 messages (single rounds -5.9 to +8.5%) and -0.45% at 300 messages (-4.3 to +2.7%); the A/A control averages -0.03% (-2.0 to +1.8%). CPU profiles of both builds differ by less than 0.35% of busy CPU in every function's self time. The earlier +3.48% came from four 100-message rounds. Figures are in scripts/bench/chat/README.md."
---

## Context

Web CPU per cable delivery is higher on trails `main` than on `v0.1.0-alpha0.16`. Both sides ran the
same harness (`scripts/bench/chat/cable.mjs`, trails#11707) at 100 sockets, 2026-12-22. New side:
trails `59e0fdb734` plus bench-only changes.

| Where                    | Rounds | Mean   | Single rounds   | A/A mean and single rounds |
| ------------------------ | ------ | ------ | --------------- | -------------------------- |
| AWS rig, one c7i.4xlarge | 4      | +3.48% | +0.63 to +5.03% | +0.50%, −2.9 to +4.9%      |
| Hosted runners           | 10     | +1.66% | −9.6 to +19%    | +0.02%, −14 to +7.3%       |

On the rig that is about 804 µs against 831 µs, up in all four rounds and above the chat gate
(+3%, `MAX_CABLE_CPU_PCT` in `scripts/bench/paired.mjs`). Four rounds make a rise likely, not proven.
Live heap per socket did not change (+0.5%).

The range is `v0.1.0-alpha0.16..59e0fdb734`, 83 commits. No commit has been identified.

## Acceptance criteria

- [ ] A paired cable pass with enough rounds to clear the A/A noise confirms or rejects the rise
- [ ] If it is real, the commit or function behind it is named from CPU profiles of both builds, and it is fixed or a story is filed against the package that holds it
- [ ] If it is noise, this story closes `FALSIFIED:` with the figures
