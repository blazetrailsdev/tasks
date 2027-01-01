---
title: "The gallery's shown-only package check fails when it checked nothing"
status: draft
updated: 2027-01-01
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The Devise gallery's smoke test checks that the gallery fetches none of the packages it only shows
(`packages/website/playground/scripts/smoke-devise.mjs`, the loop over `requestedUrls` after the provider setup pages). On a built
bundle it fetches each requested chunk and looks for `OmniAuth::Strategies::`. It can pass without having checked anything:

- It ignores the response. Vite's `preview()` answers a missing script with 200 and an HTML page, so that page is searched instead.
- Nothing shows that the pattern still matches a built chunk that holds one of those packages.

trails#12158 fixed the same two gaps in `webauthnIn` (`packages/website/playground/scripts/smoke-devise-webauthn.mjs`), which
checks the status and the content type, and skips the previewed app's own scripts under `/preview/`.

## Acceptance criteria

- [ ] The loop fails on a response that is not a script, sharing its fetch with `webauthnIn`.
- [ ] The smoke test fails if the pattern matches no chunk that is known to hold an OmniAuth strategy.
