---
title: "Campfire: port the four stubbed ApplicationCable::Connection tests"
status: draft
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
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/campfire/test/channels/application-cable/connection.test.ts:45-55` holds four empty `it.skip` stubs. Upstream: `vendor/campfire/v1.5.13/test/channels/application_cable/connection_test.rb`.

## Acceptance criteria

- The four tests are ported with Rails' bodies and pass, or each is parked under a PERMANENT-SKIP line citing the ratified CLAUDE.md section that makes it unportable.
