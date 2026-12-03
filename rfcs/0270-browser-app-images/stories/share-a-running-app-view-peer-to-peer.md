---
title: "share-a-running-app-view-peer-to-peer"
status: blocked
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: ["website", "browser-runtime"]
deps:
  - share-signaling-endpoint-and-turn
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: "2026-12-04T11:16:26Z"
assignee: "share-a-running-app-view-peer-to-peer"
blocked-by: "needs share-signaling-endpoint-and-turn: GitHub Pages has no server for signaling; signaling host and TURN provider are an operator decision"
closed-reason: null
---

## Context

The playground serves the running app from a `runtime` iframe: the page's
service worker (registered in `packages/website/playground/src/host/main.ts`,
`start()`) turns each preview request into a `postMessage` to that iframe, and
the runtime answers it as a Rack request. Sharing the **app view** (not the
editor) with another person means carrying those same requests from a second
browser to the host tab.

Chosen shape (owner, 2026-12-03): peer to peer over a WebRTC data channel, so
no server ever holds or relays the app's content. A hosted relay URL
(ngrok-style) was rejected because the site's domain would host whatever a
visitor builds.

Out of scope: Action Cable and Turbo Streams. The playground deliberately
loads neither (`@blazetrails/actioncable` needs `websocket-driver`, and
service workers cannot intercept a WebSocket). A guest sees changes on its
next request; live push is a later story, if ever.

## Acceptance criteria

- [ ] A **Share app** button in the playground header creates a link that
      opens the app view only: no file tree, editor, console or database tab.
- [ ] The guest page registers its own service worker, which forwards each
      request (method, path, headers, body) over an `RTCDataChannel` to the
      host tab. The host hands it to the runtime through the same path its own
      preview uses, and streams the response back. Cookies and sessions are
      per guest.
- [ ] Signaling is a stateless endpoint that only exchanges the SDP offer and
      answer, then forgets them. It never sees a request or a response. STUN
      is used, and a TURN fallback is configured for symmetric NATs.
- [ ] The host sees who is connected and can end the share. Closing or
      reloading the host tab ends it, and the guest gets a "the host stopped
      sharing" page, not a broken one.
- [ ] Guests cannot reach the editor, the console line, `/trails/info/*` or a
      migration. The host-side forwarder rejects those paths.
- [ ] A Playwright test with two browser contexts: a guest creates a record
      through the shared app, and the host's preview and database tab show it.
- [ ] The limits are stated on the share dialog: the host tab must stay open
      (background throttling may slow the share), and changes show on the
      guest's next request.
