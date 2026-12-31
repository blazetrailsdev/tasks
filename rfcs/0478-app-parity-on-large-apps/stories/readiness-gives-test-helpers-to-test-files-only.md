---
title: "Readiness gives the test helpers to test files only"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

Finding 20 of the review of trails#12103. `trails-parity` is a tool with no Rails counterpart.

`HOSTS` in `packages/app-parity/lib/readiness.ts:155` gives a file its implicit receiver, and `#hosts` (`:492`) matches each
glob under `**/`, so that an engine's files resolve like the app's own. `**/{test,spec}/**` also matches a directory called
`test` or `spec` under `app/` or `lib/`. `travel_to(1)` in `lib/spec/tool.rb` or `app/services/test/tool2.rb` then
resolves to `ActiveSupport::TestCase` and counts as a call to Rails, which hides an unknown call.

## Acceptance criteria

- `travel_to` in `lib/spec/tool.rb` and in `app/services/test/tool2.rb` is reported as unknown.
- `travel_to` in `test/`, `spec/` and an engine's `vendor/engines/pay/spec/` still resolves to `ActiveSupport::TestCase`. A test holds all of these.
