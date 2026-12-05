---
title: "playground-webkit-playwright-install-timeout"
status: done
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10983
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

On trails#10976 (run 46727695303, job 142930138307), `Playground smoke (webkit)` hit its 20-minute `timeout-minutes` (`.github/workflows/playground.yml:20`). The step `pnpm --filter @blazetrails/website exec playwright install --with-deps webkit` (`playground.yml:37`) ran from 19:36:14Z to 19:54:14Z (18 minutes) and was cancelled. The smoke steps (`:38-43`) never ran, and every earlier step passed.

`~/.cache/ms-playwright` is cached per browser (`playground.yml:32-35`). `--with-deps` still runs apt for webkit's system libraries on every run, and that install is what hung. The chromium leg of the same run did not time out.

## Acceptance criteria

- [ ] The webkit system-dependency install cannot use up the job's budget. Options: a step-level `timeout-minutes` with one retry, or caching or pre-installing the apt deps (for example, a Playwright container image) so `--with-deps` is not a cold apt install on every run.
- [ ] A slow install shows up as its own step failure, not as a job-level `timed_out` that cancels the smoke steps.
