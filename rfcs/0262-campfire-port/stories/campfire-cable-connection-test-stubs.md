---
title: "Campfire: port the four stubbed ApplicationCable::Connection tests"
status: blocked
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - actioncable-connection-test-socket-rails-8-2
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-09T13:03:44Z"
assignee: "action-text-content-load-hook-fires-before-to-prepare"
blocked-by: "Waits on story actioncable-connection-test-socket-rails-8-2 (deps edge added): the four stubs are the same four tests, which need Rails 8.2's connection test socket. No ratified CLAUDE.md section makes them permanently unportable, so they stay it.skip under that story's CONVERGEABLE line."
closed-reason: null
---

## Context

`examples/campfire/test/channels/application-cable/connection.test.ts:45-55` holds four empty `it.skip` stubs. Upstream: `vendor/campfire/v1.5.13/test/channels/application_cable/connection_test.rb`.

## Acceptance criteria

- The four tests are ported with Rails' bodies and pass, or each is parked under a PERMANENT-SKIP line citing the ratified CLAUDE.md section that makes it unportable.
