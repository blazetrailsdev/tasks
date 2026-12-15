---
title: "actioncable-connection-test-socket-rails-8-2"
status: blocked
updated: 2026-12-15
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-09T13:03:44Z"
assignee: "action-text-content-load-hook-fires-before-to-prepare"
blocked-by: "Waits on a Rails 8.2 release and a vendor bump (operator ruling 2026-12-15: trails targets Rails 8.1.4.1; 8.2 APIs are not ported early from vendor/rails-main). The four tests drive Rails 8.2's ActionCable (Connection.new(server, socket), TestSocket, TestServer, socket.perform_work; rails/rails@8b06b0eb, actioncable/lib/action_cable/connection/test_case.rb), and the vendored Rails 8.1.4.1's Connection::Base#initialize(server, env) and TestCase#connect have no socket. Unblocks when vendor/rails moves to a release with the 8.2 connection/socket split."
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
