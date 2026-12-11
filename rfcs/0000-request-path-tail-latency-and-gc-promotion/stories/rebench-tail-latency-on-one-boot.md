---
title: "Re-bench p99, promotion and CPU against Rails on one rig boot"
status: ready
updated: 2026-12-11
rfc: "0000-request-path-tail-latency-and-gc-promotion"
cluster: harness
packages: [examples]
deps:
  [
    request-promotes-eleven-kb-with-no-slot-holder,
    request-path-settles-synchronous-work-without-a-promise,
    query-cache-store-clear-spells-map-clear,
    relation-clone-rig-pass-and-own-getter-probe,
  ]
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The RFC's Verification section is measured on one rig boot, against the Rails
submission, at 4,000 users. RFC 0271's last re-bench (trails#11247) recorded
main's p99 and promotion but no Rails figure on the same boot. This story runs
the Verification pass once its dependencies have landed.

## Acceptance criteria

- [ ] Plain passes of the Rails submission and trails main on one boot, two
      each, at 4,000 users, with the checked-in conduit harness: CPU per request,
      p95, p99, peak RSS.
- [ ] Promotion per request at 4,000 users, measured as trails#11247 did
      (`v8.GCProfiler` in the serving process, old-space promotion over the
      measured run).
- [ ] Each Verification target is recorded as met or missed in the RFC's
      Changelog.
