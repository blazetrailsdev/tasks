---
title: "playground-firefox-webkit-analyze-images"
status: in-progress
updated: 2026-12-22
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11718
claim: "2026-12-22T17:25:06Z"
assignee: "playground-firefox-webkit-analyze-images"
blocked-by: null
closed-reason: null
---

## Context

A chat image is analyzed and thumbnailed in a playground tab only where the runtime's frame has
`SharedArrayBuffer`, which `wasm-vips` needs. `packages/browser-runtime/public/sw.js` serves that frame
with `Document-Isolation-Policy: isolate-and-credentialless`. Chromium 148 honours it. Firefox 150 and
WebKit 26.4 ignore it (checked with Playwright's builds), so `packages/browser-runtime/lib/shims/wasm-vips.ts`
raises `ERR_MODULE_NOT_FOUND`, `examples/chat/config/environments/playground.ts` disables the variant
processor, and an uploaded image is a download link
(`vendor/campfire/v1.5.13/app/helpers/messages/attachment_presentation.rb:22-26`).

COOP/COEP on the whole playground page would isolate both browsers, but needs every page in the preview
frame and every cross-origin resource to opt in, and a reload once the service worker controls the page.

## Acceptance criteria

- In Firefox and WebKit an image uploaded in a playground tab is analyzed, so its blob carries `width` and `height`, and chat shows its thumbnail.
- The preview frame, share guests and the offline boot still pass the playground smoke in Chromium.
- The smoke's `isolated` branch for a download link is removed.
