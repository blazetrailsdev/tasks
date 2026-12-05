---
title: "Bound playground playwright --with-deps apt install against mirror stalls"
status: done
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#10983
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

trails#10969, run 46698745306, job "Playground smoke (webkit)" timed out at 20 minutes (`.github/workflows/playground.yml`, `timeout-minutes: 20`) without running a test. The whole time went to `playwright install --with-deps webkit`, whose apt download from `us-west-2.ec2.archive.ubuntu.com` stalled: single 200–300 kB packages took 4–17 s, and the job was cancelled while fetching package 127 (`libwebrtc-audio-processing1`). A re-run passed. This is the playground counterpart of `bound-pg-lane-apt-against-mirror-stalls`.

## Acceptance criteria

- A stalled mirror can no longer use up the job's 20-minute limit. Either bound the apt step with retries and a timeout (`Acquire::Retries`, `Acquire::http::Timeout`), or cache or skip the system dependencies, for example by caching the apt archives keyed on the Playwright version.
- The fix covers both matrix browsers.
