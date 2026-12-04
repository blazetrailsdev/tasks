---
title: "playground-loads-action-cable-and-turbo"
status: in-progress
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11087
claim: "2026-12-04T16:17:15Z"
assignee: "playground-loads-action-cable-and-turbo"
blocked-by: null
closed-reason: null
---

## Context

`tab-action-cable-transport` shipped the transport: the tab `ClientSocket` /
`WebSocket` (`packages/browser-runtime/lib/actioncable/`), the `TabSocket`
client (`packages/browser-runtime/lib/tab-socket.ts`), the service worker's
`sw:socket` route (`packages/browser-runtime/public/sw.js`), the runtime's
`upgrade` (`lib/main.ts`) and the `tabActionCable` Vite resolver
(`packages/browser-runtime/vite.ts`). The playground runtime does not yet load
`@blazetrails/actioncable` or `@blazetrails/turbo`
(`packages/browser-runtime/lib/package-names.ts`), so nothing above the
transport runs in a tab yet.

## Acceptance criteria

- [ ] `@blazetrails/actioncable`, `@blazetrails/turbo` and `@blazetrails/activejob` are in `PACKAGE_NAMES`, and an app mounts `ActionCable.server` at `/cable` with the `async` pub/sub adapter; `broadcast_later` runs on ActiveJob's async adapter.
- [ ] The preview installs `TabSocket` as `ActionCable.adapters.WebSocket` before `@rails/actioncable` connects.
- [ ] A bundle check over the built playground proves `websocket-driver`, `ioredis` and `pg` are absent.
- [ ] A playground smoke test: a scaffolded model with `turbo_stream_from` appends a record created in a second tab without a reload.
