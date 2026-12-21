---
title: "Firefox's CSP blocks chat's asset modules in a playground tab"
status: in-progress
updated: 2026-12-21
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 5
pr: trails#11657
claim: "2026-12-21T10:50:51Z"
assignee: "chat-playground-firefox-csp-blocks-assets"
blocked-by: null
closed-reason: null
---

## Context

In Firefox, chat's room page in a playground tab never runs its JavaScript.
Its `application-*.js` and `helpers-*.js` modules fail with
`NS_ERROR_CONTENT_BLOCKED` (Firefox's CSP). So Turbo and Stimulus don't
start, the sidebar frame is never requested, and messages stay hidden.
Chromium loads the same modules under the same policy.

The policy comes from chat's `InlineScriptHashes`
(`examples/chat/app/controllers/concerns/inline-script-hashes.ts`), a port
of campfire's `script_locations`
(`vendor/campfire/v1.5.13/app/controllers/concerns/inline_script_hashes.rb`):
`script-src localhost:4189/preview/<tab>/vite-playground/`, a scheme-less host
source limited to the asset directory. In the tab the module responses are
synthesized by the service worker (`packages/browser-runtime/public/sw.js`,
`forward`), which may be what Firefox matches differently.
trails#11556 runs the smoke's chat section in Chromium only.

## Acceptance criteria

- Find why Firefox blocks the asset modules under that policy (path matching,
  the service worker's synthesized response, or the frame's origin), and fix
  it without changing campfire's policy shape unless Firefox also blocks it
  outside a tab.
- The smoke's chat section runs in Firefox too, and its Chromium-only guard is
  removed.
