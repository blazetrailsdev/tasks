---
title: "Re-run the dev-tooling-time audit after round 2"
status: in-progress
updated: 2026-12-29
rfc: "0403-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [scripts]
deps:
  [
    vitest-other-project-caches-precompiled-fixtures,
    vitest-runtime-project-takes-chunky-png-and-dotenv,
    trailties-isolation-children-use-dist-locally,
    parity-promises-defaults-to-changed-packages,
    parity-commands-build-a-stale-dist-first,
    pre-push-runs-the-missing-units,
    stale-story-references-judges-only-the-prs-citations,
    tasks-close-reports-live-trails-citations,
  ]
deps-rfc: []
est-loc: 0
priority: null
pr: trails#12008
claim: "2026-12-29T01:16:12Z"
assignee: "chat-bench-harness-runs-redis"
blocked-by: null
---

## Context

The RFC's Verification table has targets for session time, refused pushes, stale builds and CI reds. RFC 0384 closed without its own re-run; this RFC's Motivation supplied it.

`vitest-persists-transforms-with-fs-module-cache` is left out of `deps` on purpose. It waits for a Vitest major upgrade, and no target needs it.

## Acceptance criteria

- [ ] At least 70 merged PRs whose sessions began after the last dependency merged are measured by the method in the RFC's Motivation.
- [ ] Every row of the Verification table gets a measured value, with the cohort's median PR size and the host load beside it.
- [ ] The result is posted as a new pass of the `dev-tooling-time` audit. Any missed target gets a story or a stated reason.
