---
title: "flipper: port Poller and the Poll adapter"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-sync-adapter", "flipper-http-adapter"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12164
claim: "2027-01-01T14:51:37Z"
assignee: "flipper-poller-and-poll-adapter"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. The polling loop is a ruby-compat `Thread`. RFC Open question
3 decides how `Poll#initialize`'s first sync runs.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/poller.rb` (181 lines)
- `lib/flipper/adapters/poll.rb` (104 lines)
- `lib/flipper/adapters/poll/poller.rb` (2 lines)
- `spec/flipper/adapters/poll_spec.rb` (59 lines, 4 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] The polling Thread does not keep the process alive.
- [ ] `spec_helper.rb` calls `Flipper::Poller.reset` before and after each
      example.
- [ ] `Flipper.instance` stays synchronous over a `Poll` adapter.
