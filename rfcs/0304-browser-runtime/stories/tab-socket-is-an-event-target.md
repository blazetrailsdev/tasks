---
title: "A tab's WebSocket stand-in supports addEventListener"
status: draft
updated: 2026-12-26
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`TabSocket` (`packages/browser-runtime/lib/tab-socket.ts:5`) replaces `globalThis.WebSocket` in a
previewed page (`packages/browser-runtime/lib/preview-socket.ts:4`). It is a plain class that
calls only its `onopen`, `onmessage`, `onclose` and `onerror` properties, where the browser's
`WebSocket` is an `EventTarget`. An app's script that calls `socket.addEventListener(...)`, as
most hand-written socket code does, throws `TypeError: socket.addEventListener is not a function`
in the playground and works everywhere else.

Found while writing the socket step of `packages/website/playground/scripts/smoke-devise.mjs`
(trails#11884), which uses `onclose` for this reason. Action Cable's client is not affected: it
sets the `on*` properties. No Rails counterpart: this stands in for a browser class.

## Acceptance criteria

- [ ] `TabSocket` extends `EventTarget` and dispatches `open`, `message`, `close` and `error`
      events to listeners added with `addEventListener`, with the same event objects the `on*`
      handlers get.
- [ ] The `on*` handlers still work, and `removeEventListener` and `{ once: true }` do too.
- [ ] A test covers both ways of listening, and fails on the current code for
      `addEventListener`.
