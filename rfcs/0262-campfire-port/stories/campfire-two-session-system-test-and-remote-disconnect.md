---
title: "Campfire: two-session system test and a live remote-connections disconnect test"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11410
claim: "2026-12-13T21:46:04Z"
assignee: "campfire-script-and-performance-tests"
blocked-by: null
closed-reason: null
---

## Context

The campfire-system-tests story's ACs: a two-session system test (messages, presence, typing, removal closes the socket) and a real `ActionCable.server.remote_connections.where(current_user:).disconnect(reconnect: true)` test. `examples/campfire/test/controllers/sessions-controller.test.ts:118-132` only mocks it. Upstream: `vendor/campfire/v1.5.13/app/controllers/sessions_controller.rb`, `vendor/campfire/v1.5.13/app/models/user.rb` (`close_remote_connections`).

## Acceptance criteria

- A system test with two `usingSession` browser contexts covers message delivery, presence, typing and the socket closing when a membership is removed.
- The disconnect test runs against a live cable server, not a mock.
