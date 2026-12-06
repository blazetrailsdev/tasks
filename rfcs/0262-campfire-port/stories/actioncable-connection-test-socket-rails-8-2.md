---
title: "actioncable-connection-test-socket-rails-8-2"
status: draft
updated: 2026-12-06
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Campfire 1.5.13 runs on Rails 8.2 alpha (`vendor/campfire/v1.5.13/Gemfile.lock:38`). Four tests in
`vendor/campfire/v1.5.13/test/channels/application_cable/connection_test.rb` ("closes once its session
has ended without it hearing", "keeps checking its session while open", "checks its session at most once
a minute", "a rejected connection's heartbeat doesn't fail") drive a connection through Rails 8.2's
`ActionCable::Connection::TestCase`: `socket`, `connection.beat`, `socket.closed`,
`socket.transmissions`, `ActionCable::Connection::TestSocket.build_request` and
`ActionCable::Connection::TestServer`.

trails ports Rails 8.0.5.2's `ActionCable::Connection::TestCase`
(`packages/actioncable/lib/connection/test-case.ts`), whose `connect` allocates the connection without
a socket (`vendor/rails/v8.0.5.2/actioncable/lib/action_cable/connection/test_case.rb`), so none of those
exist. The four tests are `it.skip` in `examples/campfire/test/channels/application-cable/connection.test.ts`.

## Acceptance criteria

- The connection test case gains a socket-backed connection (`TestSocket`, `TestServer`) matching what
  Campfire's tests call, or Campfire's `Connection#beat` / session check is driven another faithful way.
- The four tests run unskipped, with their Rails bodies, and pass.
