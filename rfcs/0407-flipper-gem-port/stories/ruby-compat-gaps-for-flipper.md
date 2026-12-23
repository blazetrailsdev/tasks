---
title: "ruby-compat: Concurrent::Map#put_if_absent, a writable TimerTask interval, RUBY_PATCHLEVEL and RUBY_RELEASE_DATE"
status: in-progress
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-setup
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11758
claim: "2026-12-23T14:04:42Z"
assignee: "chat-seed-fewer-calls-per-message"
blocked-by: null
closed-reason: null
---

## Context

Checked on trails `70fad88c0e`: `packages/ruby-compat/lib/concurrent/map.ts`
has no `putIfAbsent` (`configuration.rb` calls it), `concurrent/timer-task.ts`
declares `executionInterval` `readonly` (`cloud/telemetry.rb` assigns it on a
running timer), and `ruby-platform.ts` exports neither `RUBY_PATCHLEVEL` nor
`RUBY_RELEASE_DATE` (`adapters/http/client.rb`). A later story that finds
another gap files it here or as its own story.

## Acceptance criteria

- [ ] `Concurrent::Map#put_if_absent` answers the previous value or `nil`, as
      concurrent-ruby does.
- [ ] `TimerTask#execution_interval=` takes effect on the next run.
- [ ] Both constants exported, with MRI 3.3.11's values.
