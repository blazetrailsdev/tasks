---
title: "Share app on the main site: a share domain on Cloudflare"
status: blocked
updated: 2026-12-13
rfc: "0368-website"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: "2026-12-13T22:36:05Z"
assignee: "playground-popout-button-says-this-browser-only"
blocked-by: "Operator action: pick a SHARE_DOMAIN that hosts nothing else, put its zone on Cloudflare with a proxied wildcard DNS record and certificate, give CLOUDFLARE_API_TOKEN Workers Routes edit on it, set vars.SHARE_DOMAIN and submit it to the Public Suffix List (steps in packages/website/playground/README.md). No code is left; a live share check follows."
closed-reason: null
---

## Context

trails#11382 gave each share its own origin and turned **Share app** on for PR previews. The main site still hides the button: `pages.yml` builds `VITE_SHARE_ORIGIN` from `vars.SHARE_DOMAIN`, which is not set, and `src/host/share.ts` hides the button without a share origin. `SHARE_SIGNALING_URL` is set and the signaling Worker (`packages/website/playground/signaling/worker.ts`) is deployed from CI.

Cloudflare Pages takes no wildcard custom domain, so the Worker serves the playground build on a `*.<SHARE_DOMAIN>/*` route (`share-signaling.yml` adds it). `blazetrails.dev`'s DNS is not on Cloudflare, so it cannot be that zone. The operator picks the domain; the steps are in `packages/website/playground/README.md`, "Share app". The wildcard route has only been exercised by tests and a `--dry-run`, never deployed.

## Acceptance criteria

- [ ] The operator names a domain that hosts nothing else, with its zone on Cloudflare, a proxied wildcard DNS record and a certificate covering `*.<SHARE_DOMAIN>`.
- [ ] `CLOUDFLARE_API_TOKEN` has Workers Routes edit access on that zone, `vars.SHARE_DOMAIN` is set, and the Share signaling and Pages workflows pass with it.
- [ ] A share started on `https://blazetrails.dev/playground/` connects a guest on `https://<share-id>.<SHARE_DOMAIN>`, and the guest can submit a form.

## Not required: the Public Suffix List

The operator dropped the Public Suffix List submission on 2026-12-30: the list usually declines small projects. The gap it would have closed stays open. `trailsapps.dev` is not a public suffix, so one share's app can set a cookie for the whole domain, and other shares' pages can read it.
