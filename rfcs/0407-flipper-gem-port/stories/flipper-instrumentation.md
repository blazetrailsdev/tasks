---
title: "flipper: port the log and StatsD subscribers"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-named-instances", "flipper-wrapping-adapters"]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

`StatsdSubscriber` calls whatever client the app sets. Only the spec uses the
`statsd-ruby` gem, so a small test-support client stands in for it.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/instrumentation/log_subscriber.rb` (105 lines)
- `lib/flipper/instrumentation/statsd.rb` (8 lines)
- `lib/flipper/instrumentation/statsd_subscriber.rb` (23 lines)
- `lib/flipper/instrumentation/subscriber.rb` (105 lines)
- `spec/flipper/instrumentation/log_subscriber_spec.rb` (138 lines, 7 examples)
- `spec/flipper/instrumentation/statsd_subscriber_spec.rb` (121 lines, 12 examples)
- `spec/support/fake_udp_socket.rb` (27 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] The `#statsd` examples of `configuration_spec.rb` (`:34-49`) ported and
      passing.
