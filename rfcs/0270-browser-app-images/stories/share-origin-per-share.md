---
title: "Each share runs on its own origin, so one host's app cannot poison another's cache"
status: in-progress
updated: 2026-12-12
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11382
claim: "2026-12-12T15:53:03Z"
assignee: "playground-docs-share-section-matches-merged-share"
blocked-by: null
closed-reason: null
---

## Context

trails#11357 serves every share's guest view from one share origin
(`VITE_SHARE_ORIGIN`, read in `packages/website/playground/src/share/frames.ts`).
The host's app runs same-origin there and unsandboxed. A sandboxed iframe is not
an option, because the service worker does not control it. So one host's app can
`caches.open("trails-playground-…")` and overwrite the hashed `assets/` entries
that `packages/browser-runtime/public/sw.js`'s `offline()` serves cache-first.
Its code would then run in later shares from other hosts on that origin, and it
could also read their localStorage and IndexedDB. Review item N7 on trails#11357
recorded this for the operator.

## Acceptance criteria

- [ ] Each share runs on its own origin, such as `<share-id>.<share-domain>` on a wildcard Pages custom domain. `share.ts` builds the link from the share id.
- [ ] `ALLOWED_ORIGINS` in the signaling Worker (`signaling/worker.ts`) accepts the per-share origins, for example with a suffix match.
- [ ] One share's app cannot read or write another share's Cache Storage, localStorage or IndexedDB. A two-share smoke check covers this.
