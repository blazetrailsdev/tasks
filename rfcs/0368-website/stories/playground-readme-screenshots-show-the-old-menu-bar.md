---
title: "Retake the playground README's screenshots with the current menu bar"
status: draft
updated: 2026-12-30
rfc: "0368-website"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The editor screenshots in `packages/website/playground/docs/screenshots/`, shown in `packages/website/playground/README.md`, predate the current menu bar. `index-editor-light.png` still has the old "trails playground" wordmark, where `packages/website/playground/index.html` renders "BlazeTrails", and it lacks **Share app** and the "How does this work?" link. trails#12072 then moved the console hint from the header to the status bar.

`SCREENSHOTS=<dir> pnpm playground:smoke` saves the images, with `COLOR_SCHEME=dark` for the dark set (README.md, "Each app boots through"). There is no Rails counterpart.

## Acceptance criteria

- [ ] Every image in `docs/screenshots/` that shows the header or the status bar is retaken from current `main`, light and dark, with the commands the README documents.
- [ ] The retaken images show the "BlazeTrails" wordmark, and each image the README links still exists.
