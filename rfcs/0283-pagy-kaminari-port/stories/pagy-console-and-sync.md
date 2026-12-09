---
title: "Port Pagy::Console and the sync task"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-tooling
packages: ["pagy", "trailties"]
deps: ["pagy-offset", "pagy-js-client"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11300
claim: "2026-12-09T18:18:52Z"
assignee: "pagy-console-and-sync"
blocked-by: null
closed-reason: null
---

## Context

RFC §3, §5. `lib/pagy/console.rb` (loader) and `modules/console.rb` for `trails console`; `tasks/sync.rb` as a trails task that copies the JS client and `gem/stylesheets/*.css`. `cli.rb` is PERMANENT (§5); this story owns `cli_test` only to record its skips.

## Acceptance criteria

- `console_test` (8), `console_examples_test` (1) and `sync_test` (2) pass.
- `cli_test`'s 13 tests are `PERMANENT-SKIP:` citing §5.
