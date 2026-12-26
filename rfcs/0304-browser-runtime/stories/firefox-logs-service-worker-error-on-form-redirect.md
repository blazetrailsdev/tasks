---
title: "firefox-logs-service-worker-error-on-form-redirect"
status: draft
updated: 2026-12-26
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

Found in review of trails#11898. No Rails counterpart: this is the playground's service worker.

Firefox logs an error at `packages/browser-runtime/public/sw.js:173`, where `serve` answers a
tab's request with `event.respondWith(forward(...))`:

    [JavaScript Error: "Failed to load ‘’. A ServiceWorker intercepted the request and
    encountered an unexpected error." {file: ".../sw.js" line: 173}]

- It shows up once around a form's `POST` that the app answers with a redirect. The next page
  loads normally.
- Seen with Playwright's Firefox (1.66.1), on the dev server and on a production build, in the
  blog (New post) and in the Devise gallery (sign-up). Chromium and WebKit do not log it.
- The cause is not known. `forward` builds the answer with `new Response(body, { status,
headers })`, redirects included.

`packages/website/playground/scripts/smoke-devise.mjs` ignores the message, in Firefox only.

## Acceptance criteria

- [ ] The cause is found, and written in the PR body.
- [ ] Firefox logs no such error when a form in the preview redirects, on the dev server and on a
      production build. If it is a Firefox bug with no workaround, the PR links the Mozilla report.
- [ ] The exception in `smoke-devise.mjs` is removed, unless the previous point ends in a Mozilla
      report.
