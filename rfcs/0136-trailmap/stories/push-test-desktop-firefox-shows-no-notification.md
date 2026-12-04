---
title: "/push-test: desktop Firefox shows no notification though Mozilla accepts the push; locked phone and Safari untried"
status: draft
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Problem

Tried by a person on the trailmap#235 preview at `dd0f019`: Firefox on a
desktop subscribed, Mozilla's push service
(`updates.push.services.mozilla.com`) answered 200 to every push, and no
notification was seen. Firefox for Android on the same preview showed them.
The cause is not known. `9ad8b64` added a "Last push received" row to
`/push-test` (the service worker posts `push-received` to open pages) to tell
"the push never reached the browser" from "the browser took the notification
and the operating system hid it"; nobody has read that row on the failing
desktop yet.

Also not tried at the merged head: a phone with the browser in the background
or the screen locked, which is the case the server-side `delay` exists for
(`PushTestsController#deliver`, `MAX_DELAY`), and Safari on macOS.

## Acceptance

- On desktop Firefox, with the OS named: say what the row shows after
  "Send a test push" and whether "Show a local notification" shows a banner.
  If the row fills, the finding is the OS's settings and `docs/deploy.md`'s
  push section says so. If it does not, find why the push event does not fire
  (browser console for a decryption error) and file the cause against
  `@blazetrails/web-push` if the payload is at fault.
- "Send one in 5 seconds" with a phone locked shows the notification.
- Safari on macOS: subscribed and shown, or the reason recorded.
