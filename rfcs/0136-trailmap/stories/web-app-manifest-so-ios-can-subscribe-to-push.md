---
title: "Serve a web app manifest so iOS can install trailmap and subscribe to web push"
status: in-progress
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trailmap#248
claim: "2026-12-05T03:11:20Z"
assignee: "audits-fullscreen-toggle-covers-frame-text"
blocked-by: null
closed-reason: null
---

## Problem

iOS only exposes the Push API to a site installed to the Home Screen, and a
site is only installable as a web app with a manifest. trailmap serves none,
so `/push-test` on an iPhone says "this browser has no Push API (on iOS, add
the site to the Home Screen first)" (`app/assets/javascripts/push-test.js`,
`unsupported`) and adding it does not help. Web push to iOS is untested and
unreachable.

## Acceptance

- Both apps serve a web app manifest (name, icons, `display: standalone`,
  `start_url`), linked from the layout, the same bytes in each
  (`rails/script/tandem`).
- Installed to the Home Screen on iOS, `/push-test` subscribes
  (`web.push.apple.com`) and shows a pushed notification; the result is in the
  PR body.
