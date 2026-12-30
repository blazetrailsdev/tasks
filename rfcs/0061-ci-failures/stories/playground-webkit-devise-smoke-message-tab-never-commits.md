---
title: "Webkit's Devise smoke times out waiting for a message tab after a password change"
status: in-progress
updated: 2026-12-30
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12093
claim: "2026-12-30T22:18:32Z"
assignee: "package-type-changes-typecheck-the-examples"
blocked-by: null
closed-reason: null
---

## Context

"Playground smoke (webkit)" failed once on trails#12027 (run 52594604827) and
passed on the next push. `sent` waits for a new tab:
`packages/website/playground/scripts/smoke-devise.mjs:166`,
`message.waitForURL(LETTER, { waitUntil: "commit" })`, called from
`smoke-devise-plugins.mjs:73` after the admin's expired password is changed. It
timed out after 30 s. Every request the app logged answered 200, and Chromium and
Firefox passed on the same commit.

trails#11968 (`devise-smoke-opens-messages-without-waiting-for-load`) had already
moved this wait to `commit`, so the `load` event is not the cause. The cause was
not established.

## Acceptance criteria

- The cause of the tab not reaching the message URL is found and fixed, or the
  failure prints the new tab's URL and console so that the next one shows it.
- The Devise part of the smoke passes in three webkit runs in a row.
