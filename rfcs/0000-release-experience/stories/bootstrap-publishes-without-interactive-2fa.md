---
title: "Bootstrap asks for each new package's npm approval by push, and waits for it"
status: ready
updated: 2026-12-12
rfc: "0000-release-experience"
cluster: release-push
packages: [scripts]
deps: [release-push-subscriptions, ringo-release-posts-operator-events]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`, `webhook/crons.go`).

## Context

alpha0.11's Bootstrap published 7 new packages, and npm asked for a browser approval per publish. npm warns that 2FA-bypass tokens are being restricted for direct publishing.

## Acceptance criteria

Decided in the RFC (Open question 1): one approval per new package, delivered as an `npm-auth` push.

- Each approval link is pushed within seconds of being printed.
- If an approval expires (`E404 …/-/v1/done`), Bootstrap retries that package once with a fresh link and push, instead of failing the run.
- Once a new package's first publish lands, its trusted publisher is configured (`npm trust`, see 0061's `release-bootstrap-npm-trust-asks-yes-no`), so it never needs an approval again.
