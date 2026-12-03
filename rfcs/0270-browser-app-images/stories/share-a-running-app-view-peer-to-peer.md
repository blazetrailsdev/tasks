---
title: "share-a-running-app-view-peer-to-peer"
status: blocked
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: ["website", "browser-runtime"]
deps:
  - share-signaling-endpoint-and-turn
  - tab-action-cable-transport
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

Infrastructure (owner, 2026-12-03): Cloudflare, managed. Signaling is a
Cloudflare Worker with one Durable Object per share link, and the relay
fallback is Cloudflare's managed TURN service. No server of ours carries app
traffic, and there is no TURN server to run or harden.

Action Cable rides the same data channel once `tab-action-cable-transport`
lands: the guest's `TabSocket` messages are forwarded like its HTTP requests,
so Turbo Streams reach a guest live (Campfire in the playground needs this).

## Acceptance criteria

- [ ] A **Share app** button in the playground header creates a link that
      opens the app view only: no file tree, editor, console or database tab.
- [ ] The guest page registers its own service worker, which forwards each
      request (method, path, headers, body) over an `RTCDataChannel` to the
      host tab. The host hands it to the runtime through the same path its own
      preview uses, and streams the response back. Cookies and sessions are
      per guest.
- [ ] Signaling is a Cloudflare Worker with a Durable Object per share link.
      It only exchanges the SDP offer and answer and ICE candidates, then
      forgets them; it never sees a request or a response.
- [ ] STUN is Cloudflare's (`stun:stun.cloudflare.com:3478`). The relay
      fallback is Cloudflare's managed TURN: the Worker mints short-lived TURN
      credentials per share from an API token held as a Worker secret, and
      their lifetime matches the share link's (one hour by default). No TURN
      key reaches the browser bundle.
- [ ] A guest's Action Cable connection (`TabSocket`) is carried over the same
      data channel, so a Turbo Stream broadcast on the host reaches the guest
      without a reload.
- [ ] The host sees who is connected and can end the share. Closing or
      reloading the host tab ends it, and the guest gets a "the host stopped
      sharing" page, not a broken one.
- [ ] Guests cannot reach the editor, the console line, `/trails/info/*` or a
      migration. The host-side forwarder rejects those paths.
- [ ] A Playwright test with two browser contexts: a guest creates a record
      through the shared app, and the host's preview and database tab show it.
- [ ] The limits are stated on the share dialog: the host tab must stay open
      (background throttling may slow the share and delay Action Cable
      heartbeats).
