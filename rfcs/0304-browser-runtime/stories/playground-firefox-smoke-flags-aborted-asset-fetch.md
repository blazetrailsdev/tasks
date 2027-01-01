---
title: "playground-firefox-smoke-flags-aborted-asset-fetch"
status: draft
updated: 2027-01-01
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

The playground smoke test's "the gallery logs no error" step fails now and then in Firefox. Firefox logs "Failed to load …. A
ServiceWorker intercepted the request and encountered an unexpected error" when a page goes away while `sw.js` still fetches for it.
`packages/website/playground/scripts/smoke-devise.mjs` ignores that message only when its URL is empty (`Failed to load ‘’`).

Seen on trails#12158 with a traced run of the built bundle: the message named `/playground/assets/tab-socket-*.js` right after the
OmniAuth developer sign-in, whose redirect leaves a page whose `preview-socket` script is still loading. Two of five full Firefox
runs failed, both with three smoke runs at once; the others passed. The blog and Bookshelf steps log the same kind of message for
`editor-virtualizer-*.js` and `blank-*.js`, and nothing checks for it there. Here the throw comes from `offline` in
`packages/browser-runtime/public/sw.js`, whose `fetch` rejects when the request is aborted and no cached copy exists.

Related: `firefox-logs-service-worker-error-on-form-redirect` covers the empty-URL message.

## Acceptance criteria

- [ ] `sw.js` or the smoke test tells a request whose page went away from one that failed, and only the first is ignored.
- [ ] A script that really fails to load still fails the smoke test.
- [ ] Ten full Firefox runs of the built bundle, three at a time, log no such failure.
