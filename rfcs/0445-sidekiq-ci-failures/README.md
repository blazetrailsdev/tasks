---
rfc: "0445-sidekiq-ci-failures"
title: "Sidekiq CI Failures"
status: active
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - "sidekiq"
clusters: []
priority: 0
---

# RFC 0445 — Sidekiq CI Failures

ringo files a fixer story here when CI goes red on the `main` branch of `blazetrailsdev/sidekiq`. RFC 0061 does the same for trails.

The two are apart because a story is implemented in the repository its RFC routes to. Sidekiq is LGPL-3.0 and trails is MIT, so a Sidekiq fix must never be written in trails. ringo names this RFC in `CI_FAILURES_RFCS` and routes it in `STORY_REPOS`.

Only failures on Sidekiq's own `main` belong here. Other work on the package goes in RFC 0409 or the backlog, RFC 0444.
