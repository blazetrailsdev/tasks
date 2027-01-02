---
title: "playground-new-tab-first-opens-a-404-in-safari"
status: draft
updated: 2027-01-02
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while checking passkeys for `playground-passkeys-checked-in-safari` (RFC 0424). On the live playground
(`https://blazetrails.dev/playground/#app=devise`, v0.1.0-alpha0.23) in Safari on macOS, the operator opened the preview
in a new tab and got a 404. It happened in two separate tries. Each time, opening another new tab worked, and the app then
ran there, sign-in included.

- The new-tab button is `window.open(previewPath + location, "_blank")`
  (`packages/website/playground/src/host/main.ts:956`).
- A preview URL exists only in the service worker: `serve` forwards everything under `preview/` to the runtime
  (`packages/browser-runtime/public/sw.js`, `forward`). The site itself answers such a URL with 404
  (`curl https://blazetrails.dev/playground/preview/972152a7/passkeys`).
- The service worker's own failures are 503 and 504 pages, and the console log pasted after the first 404 shows no request
  that the app answered with 404. So the likely cause is that Safari sent the navigation to the network without asking the
  service worker. This is inferred, not observed: the text of the 404 page was not recorded.
- Not reproduced elsewhere. In Playwright's Linux WebKit 27.2 the new tab's request did go through the service worker, but
  that try was made while the app was still booting.

## Acceptance criteria

- [ ] The cause is known: which server answered the 404 (the site or the app), and the state of the service worker then.
- [ ] In Safari on macOS, the new-tab button opens the app on the first try, ten times out of ten, both just after the boot
      and after the playground has been idle for several minutes.
- [ ] If Safari can skip the service worker, a preview URL that reaches the site recovers by itself or says what to do,
      and does not show the site's plain 404.
