---
title: "Replace a preview page's WebSocket and fetch before its inline scripts run"
status: draft
updated: 2026-12-24
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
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

`withCable` (`packages/browser-runtime/lib/main.ts:659-665`) puts `SOCKET_SCRIPT` (`main.ts:657`) first in a preview page's `<head>`. It is a `<script type="module" src>`, so it is deferred: it runs after the document has been parsed. `packages/browser-runtime/lib/preview-socket.ts:4` sets `globalThis.WebSocket = TabSocket` only then.

A socket opened earlier, such as one from an app's classic inline `<script>`, is the browser's native `WebSocket`. It goes to the page's web server instead of the runtime. On vite's dev server a non-HMR upgrade is never answered, so the socket neither opens nor closes.

Found through trails#11807: with `preview-socket.ts` held back by 3s, the playground smoke's first guest dial reported `no close in 15s` and the runtime saw no upgrade. That PR made the smoke wait for the page's `load`; the runtime's behaviour is unchanged. An app's own module scripts are not affected, since modules run in document order. The classic inline script case is read from the code and has not been run.

`preview-fetch.ts`, which `preview-socket.ts` imports, replaces `globalThis.fetch` with the same timing.

## Acceptance criteria

- [ ] A classic inline `<script>` in a previewed page that calls `new WebSocket(...)` while the page is parsing reaches the runtime, in the host's preview and on a share guest's page.
- [ ] The `fetch` replacement from `preview-fetch.ts` is in place equally early.
- [ ] A test or smoke step opens a socket from a classic inline script and fails on the current code.
