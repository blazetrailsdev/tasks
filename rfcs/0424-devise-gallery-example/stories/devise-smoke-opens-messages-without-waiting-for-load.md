---
title: "devise-smoke-opens-messages-without-waiting-for-load"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11968
claim: "2026-12-27T23:38:33Z"
assignee: "classic-page-lists-the-unlocks-controller"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/scripts/smoke-devise.mjs:73`, `:111` and `:303` wait for an opened message with
`waitForURL(LETTER)`, which also waits for the tab's `load` event. In Firefox that wait can hang although the message
opened: one of the runs for trails#11950 stopped with `page.waitForURL did not settle in 35000ms`, after the tab had
already asked for its favicon.

That PR changed only its own step, `:165`, to `waitForURL(LETTER, { waitUntil: "commit" })`, and Firefox did not hang there
again in the nine runs that reached it afterwards. CI runs the smoke in Chromium only, so this shows in local
`BROWSER=firefox pnpm playground:smoke` runs.

## Acceptance criteria

- The three waits do not depend on the `load` event, and what follows each still waits for what it uses.
- The Devise part of the smoke passes in Chromium and in three Firefox runs in a row.
