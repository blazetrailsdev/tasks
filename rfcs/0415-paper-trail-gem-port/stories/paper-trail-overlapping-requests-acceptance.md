---
title: "paper-trail: overlapping requests each record their own whodunnit, over the real server"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-rails
packages: ["paper-trail"]
deps: ["paper-trail-controller-integration"]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:20Z"
assignee: "paper-trail-overlapping-requests-acceptance"
blocked-by: null
---

## Context

**The story that completes the smallest useful slice** (RFC § Rollout 1).

The requests must go through the real Node handler, which gives each one its own
`Thread` (`packages/rackup/test/handler/node.test.ts:555`). Two requests under
`Promise.all` on one `Thread` share state, so that shape proves nothing. Use a gate, as
that test does, so both requests are inside their action at once.

## Acceptance criteria

- [ ] In a `*.trails.test.ts` file, two overlapping HTTP requests from different users each update a record, and each version has its own user's `whodunnit` and `controllerInfo`.
- [ ] More requests than the pool has threads (five) run in sequence and overlapping, some with no user, and no version has another request's user.
- [ ] Inside one request, two overlapping `PaperTrail.request({ whodunnit })` blocks that each save a record do too, and a save after them has the request's own user.
- [ ] The first test is shown to fail when `Request.store` is a module-level variable. The PR says so.
- [ ] One test covers the slice end to end: create, update and destroy through a controller, then `reify` the last version.
