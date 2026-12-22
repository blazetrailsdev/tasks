---
title: "Share app: a failed guest sign-in is retried on the guest's next request"
status: in-progress
updated: 2026-12-22
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11718
claim: "2026-12-22T17:25:06Z"
assignee: "playground-firefox-webkit-analyze-images"
blocked-by: null
closed-reason: null
---

## Context

trails#11682 signs each new Share app guest in as a seeded chat user. In `packages/browser-runtime/lib/main.ts`, `handle` calls `signInAs(guestAccounts[...], jar)` once, when the guest's cookie jar is first created (`fresh`). If that sign-in fails (for example `GET /session/new` returns a non-200 status, or `POST /session` does not redirect), the only trace is a `console.error`. Because the jar now exists, `fresh` is false on every later request, so the guest is never retried and lands on chat's login form again with no hint of an account.

## Acceptance criteria

- A failed guest sign-in is retried on that guest's next request, instead of leaving the guest's jar marked as seen.
- The host's console says which guest and which account failed to sign in.
- The playground smoke still shows a share guest opening chat signed in, with no login form.
