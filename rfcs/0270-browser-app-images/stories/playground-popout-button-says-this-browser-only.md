---
title: "The preview's open-in-new-tab button says it works in this browser only"
status: done
updated: 2026-12-13
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11406
claim: "2026-12-13T22:36:05Z"
assignee: "playground-popout-button-says-this-browser-only"
blocked-by: null
closed-reason: null
---

## Context

The preview toolbar's `#popout` button (`packages/website/playground/index.html`, "Open the preview in a new tab", ↗) opens `/playground/preview/<tab>/…`. That URL is answered by the service worker of the browser running the app, so on any other computer it is a 404. While trying trails#11382's preview, a user sent that URL to a second computer and expected it to load; **Share app** is the feature for that, and nothing on the button says so.

## Acceptance criteria

- [ ] The button's `title` and `aria-label` say the new tab works in this browser only.
- [ ] In a build that shows **Share app**, the `title` points to it for other computers. A build that hides it does not mention it.
- [ ] Any smoke selector that reads the old label is updated.
