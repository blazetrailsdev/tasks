---
title: "share-app-on-pr-previews"
status: blocked
updated: 2026-12-12
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11382
claim: "2026-12-12T15:53:03Z"
assignee: "playground-docs-share-section-matches-merged-share"
blocked-by: "Operator setup: code ships in trails#11382; the last criterion (a guest connects on a live PR preview) needs CLOUDFLARE_API_TOKEN with Workers edit access, vars.SHARE_SIGNALING_URL set, and the Share signaling workflow run"
closed-reason: null
---

## Context

trails#11357 added **Share app** to the playground. The signaling Worker lives in
`packages/website/playground/signaling/` and deploys from
`.github/workflows/share-signaling.yml`. The host's share code is in
`src/host/share.ts`, and the guest page is `share.html` plus `src/share/guest.ts`.
The button appears only when the build has both `VITE_SHARE_SIGNALING_URL` and
`VITE_SHARE_ORIGIN`, the second a different origin from the playground's
(`src/share/frames.ts`, `shareOrigin`).

Only `pages.yml` passes those two settings. The PR preview build
(`.github/workflows/website-preview.yml:76`, `playground:build`) passes neither,
and each preview is served from a single origin, `pr-N.<project>.pages.dev`. So
Share app is hidden on every PR preview, and today the feature can only be tested
locally (Miniflare signaling, with `localhost` and `127.0.0.1` as the two origins,
as `scripts/smoke.mjs` does).

## Acceptance criteria

- [ ] The PR preview build sets `VITE_SHARE_SIGNALING_URL` to the deployed signaling Worker. That is the production Worker, or a preview Worker deployed by `wrangler` with its own Durable Object namespace.
- [ ] Each preview serves the same playground build on a second origin for guests, such as a second Cloudflare Pages project or a branch alias, and the preview build's `VITE_SHARE_ORIGIN` points at it.
- [ ] The Worker's `ALLOWED_ORIGINS` admits the preview origins, or the preview Worker sets its own list.
- [ ] The preview comment links both the host URL and the share origin.
- [ ] A share opened on a PR preview connects a guest in a second browser.
