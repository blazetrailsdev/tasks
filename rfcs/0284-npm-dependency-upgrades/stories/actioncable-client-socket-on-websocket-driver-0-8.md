---
title: "Decide and land actioncable on websocket-driver 0.8"
status: in-progress
updated: 2026-12-21
rfc: "0284-npm-dependency-upgrades"
cluster: runtime-libs
packages: ["actioncable"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11649
claim: "2026-12-21T01:50:50Z"
assignee: "actioncable-client-socket-on-websocket-driver-0-8"
blocked-by: null
closed-reason: null
---

## Context

`packages/actioncable/lib/connection/client-socket.ts:88` builds its driver with
`Driver.http(driverRequest(this.env), { protocols })` from the npm
`websocket-driver`. 0.8.x validates the handshake version: `hybi.js:288-292`
throws `Unsupported WebSocket version: undefined` unless the request carries
`Sec-WebSocket-Version: 13`. 0.7.x, like the Ruby gem Rails uses, does not.

Rails' own client-socket test opens its connection without that header
(`packages/actioncable/test/connection/client-socket.test.ts:87-93`, mirroring
`vendor/rails/v8.0.5.2/actioncable/test/connection/client_socket_test.rb`), so on
0.8.3 two tests fail: "delegate socket errors to on_error handler" (errors is
`["Unsupported WebSocket version: undefined"]`, not `["foo"]`) and "closes hijacked
i/o socket at shutdown" (`@stream` is never set).

The manifest declared `websocket-driver >=0.7.4`, so a fresh install of the published
package resolved 0.8.3 while the lockfile tested 0.7.4. The 2026-12-08 dependency
sweep narrowed `packages/actioncable/package.json:44` to `^0.7.4` (locked 0.7.5).
`packages/actioncable/lib/websocket-driver.d.ts` is the hand-written declaration.

## Acceptance criteria

- [ ] Decide and record whether actioncable moves to websocket-driver 0.8.x: a real
      browser sends version 13, so only a versionless handshake behaves differently
      from Rails (which accepts it).
- [ ] If it moves: the range admits 0.8.x, `packages/actioncable/test/connection`
      passes without editing a Rails-named test's env, and the versionless handshake
      arm matches Rails or is receipted.
- [ ] If it stays: the `^0.7.4` cap carries the reason where a reader of the manifest
      finds it (the package README's dependency notes).
