---
title: "The operator subscribes to release pushes, and ringo's events reach them"
status: in-progress
updated: 2026-12-13
rfc: "0378-release-experience"
cluster: release-push
packages: [web-push]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trailmap#272
claim: "2026-12-13T15:31:02Z"
assignee: "release-push-subscriptions"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin where the page is shared.

## Context

trailmap has a VAPID pair and `/push-test`, which stores no subscriptions. A release needs the operator at two moments: an npm approval (whose link expires in minutes; alpha0.11's first run failed on one) and the merge.

## Acceptance criteria

- A Hub model stores push subscriptions; `/releases` has a "Notify me" control that subscribes this browser and can unsubscribe.
- ringo and trailmap run on the same dokku host, so the endpoint is reached over the host's internal network and refuses any other origin (`LoopbackOnly`, as the fleet relay endpoints do). A `POST` takes `{ kind: "npm-auth" | "ready-to-merge", version, url }` and pushes to every subscription; tapping opens `url`. Expired subscriptions are deleted.
- Lands in both apps, with tests on each side.
