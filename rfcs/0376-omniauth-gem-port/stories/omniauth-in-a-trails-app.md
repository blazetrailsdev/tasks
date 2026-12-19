---
title: "omniauth: sign in end to end through Developer in a trails app"
status: in-progress
updated: 2026-12-19
rfc: "0376-omniauth-gem-port"
cluster: oa-app
packages: ["omniauth", "trailties"]
deps: ["omniauth-builder-and-developer", "rack-protection-awaits-async-session"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11582
claim: "2026-12-19T20:40:14Z"
assignee: "omniauth-in-a-trails-app"
blocked-by: null
closed-reason: null
---

## Context

RFC Verification: a trails app signs in through `Developer` from form to
callback with the token check on.

## Acceptance criteria

- [ ] A test boots a trails app with `OmniAuth::Builder` and `Developer`,
      POSTs `/auth/developer` with a valid token, submits the form, and the
      callback sees `omniauth.auth` with the submitted uid and info.
- [ ] The same POST without a token fails with `authenticity-error` (RFC Open question 4).
