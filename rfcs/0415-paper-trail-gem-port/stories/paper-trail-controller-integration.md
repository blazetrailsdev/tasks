---
title: "paper-trail: controller callbacks (setPaperTrailWhodunnit, userForPaperTrail, infoForPaperTrail)"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-rails
packages: ["paper-trail"]
deps: ["paper-trail-trailtie-and-request-cleanup"]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#11779
claim: "2026-12-24T01:08:59Z"
assignee: "paper-trail-controller-integration"
blocked-by: null
---

## Context

`onLoad("action_controller")` precedent: `packages/devise-security/lib/trails.ts:23`.
`beforeAction`: `packages/actionpack/lib/abstract-controller/callbacks.ts:171`.

`userForPaperTrail` and `infoForPaperTrail` may answer promises, because looking up the
current user usually does. The gem's spec clears `RequestStore` by hand; the port
deletes the `IsolatedExecutionState` key there instead.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/frameworks/rails/controller.rb` (103 lines)
- `spec/controllers/widgets_controller_spec.rb` (7 examples)
- `spec/controllers/articles_controller_spec.rb` (2 examples)
- `spec/requests/articles_spec.rb` (3 examples)
- `spec/dummy_app/app/controllers/*.rb`, `spec/dummy_app/config/routes.rb`

## Acceptance criteria

- [ ] The file is ported, and the three spec files pass under their upstream names.
- [ ] `setPaperTrailEnabledForController` and `setPaperTrailControllerInfo` run before every action; `setPaperTrailWhodunnit` runs only where an app asks for it.
- [ ] A trails-only test uses an async `userForPaperTrail` and records the resolved user, never a promise.
- [ ] A controller with no `currentUser` method records a null `whodunnit`.
