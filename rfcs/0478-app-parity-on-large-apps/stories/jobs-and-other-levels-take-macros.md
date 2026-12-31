---
title: "The jobs and other levels can count an app's own macros"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: [class-without-methods-is-an-item]
deps-rfc: []
est-loc: 90
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

`levels.models.macros` and `levels.controllers.filters` add class-body calls that a gem
defines. The `jobs` level has a fixed list, `JOB_MACROS`
(`packages/app-parity/lib/jobs.ts:8`), and `other` has none. So the `sidekiq_options` of a
worker and the `attributes` of a serializer are not counted, whatever the config says,
although they are most of what those classes contain.

## Acceptance criteria

- [ ] `levels.jobs.macros` and `levels.other.macros` take the same shape as
      `levels.models.macros`, and compare literal options the same way.
- [ ] A macro counts only in the class body, as in `models`.
- [ ] The README shows `sidekiq_options` and a serializer's `attributes`.
- [ ] A macro that is listed and never used is reported, as an unmatched glob is.
