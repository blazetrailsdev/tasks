---
title: "The browser script, served by Vite"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-app
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-views-and-helpers"
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:03Z"
assignee: "devise-webauthn-browser-script"
blocked-by: null
---

## Context

`app/assets/javascript/devise/webauthn.js`, 202 lines that define `webauthn-create` and `webauthn-get`. Upstream has no unit tests for it;
its system specs cover it.

RFC sections: § 6.

## Acceptance criteria

- [ ] The script ships unchanged as `@blazetrails/devise-webauthn/webauthn.js`, with no dependency on the server code.
- [ ] A Vite build of a page that imports it succeeds, and package size is recorded.
- [ ] In Chromium, each element fetches its options, calls the browser and submits the form.
