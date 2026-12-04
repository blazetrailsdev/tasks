---
title: "Action Cable in a playground tab: a MessagePort transport behind ClientSocket and ActionCable.adapters.WebSocket"
status: in-progress
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: ["actioncable", "browser-runtime", "website"]
deps: []
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11087
claim: "2026-12-04T11:16:26Z"
assignee: "share-a-running-app-view-peer-to-peer"
blocked-by: null
closed-reason: null
---

## Context

The playground runs a trails app in a `runtime` iframe and serves its pages
through a service worker (`packages/website/playground/src/host/main.ts`). A
service worker cannot intercept a WebSocket, and trails' Action Cable
transport cannot load in a tab: `packages/actioncable/lib/connection/client-socket.ts`
and `connection/web-socket.ts` import `websocket-driver` at the top of the
file, which needs Node sockets. Everything above the transport
(`Connection::Base`, subscriptions, channels, `stream_from`, the `async`
pub/sub adapter in `subscription-adapter/async.ts`) runs in a tab unchanged.

Both ends of Action Cable already have a seam for this:

- The client: `@rails/actioncable` reads its socket class from
  `ActionCable.adapters.WebSocket`, a public setting.
- The server: `ActionCable::Connection::WebSocket` wraps `ClientSocket`
  (`vendor/rails/v8.0.5.2/actioncable/lib/action_cable/connection/web_socket.rb`,
  `client_socket.rb`). Only `ClientSocket`'s byte framing needs Node.

This is the transport the Campfire port (RFC 0262) needs in order to run in
the playground with Turbo Streams, typing indicators and presence intact, and
the one `share-a-running-app-view-peer-to-peer` carries over its data channel.

## Acceptance criteria

- [ ] A tab-side `ClientSocket` with the ported class's interface carries
      already-split messages over a `MessagePort`: `transmit` posts, and an
      incoming message reaches `connection.receive`. It is the one receipted
      deviation; `Connection::Base` and everything above it is the ported code.
- [ ] `Connection::WebSocket#possible?` answers true for a request the runtime
      marks as a tab upgrade.
- [ ] A client `TabSocket` (the `WebSocket` interface: `send`, `close`,
      `readyState`, `onopen` / `onmessage` / `onclose` / `onerror`) is installed
      as `ActionCable.adapters.WebSocket` in the playground preview, and speaks
      to the runtime over a `MessageChannel`.
- [ ] The playground build resolves `client-socket.ts` and `web-socket.ts` to
      the tab versions (a `browser` export condition or the Vite alias), and a
      bundle check proves `websocket-driver`, `ioredis` and `pg` are absent.
- [ ] Pub/sub is the `async` adapter; Turbo's `broadcast_later` runs on
      ActiveJob's async adapter.
- [ ] A playground smoke test: a scaffolded model with `turbo_stream_from`
      appends a record created in a second tab without a reload.
