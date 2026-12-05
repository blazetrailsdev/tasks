---
title: "connected-to-stack-key-is-a-js-symbol"
status: done
updated: 2026-12-05
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11142
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails keys the connected-to stack as
`ActiveSupport::IsolatedExecutionState[:active_record_connected_to_stack]`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/core.rb:217-221`), the key
`config.action_controller.live_streaming_excluded_keys` documents
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/live.rb:63-80`).
trails keys it `Symbol.for("ar_connected_to_stack")`
(`packages/activerecord/lib/core.ts:563`), a JS Symbol (root CLAUDE.md: a Ruby
Symbol is a JS string), so an app cannot exclude it from Live streaming threads.

## Acceptance criteria

- [ ] The key is the Ruby Symbol's string spelling, as Rails names it
- [ ] Excluding it through `liveStreamingExcludedKeys` keeps it out of the
      streaming thread's shared state (a test)
