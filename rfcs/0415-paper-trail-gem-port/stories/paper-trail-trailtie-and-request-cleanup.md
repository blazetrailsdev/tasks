---
title: "paper-trail: trailtie, request cleanup and the version compatibility check"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-rails
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-core"]
deps-rfc: []
est-loc: 360
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:51Z"
assignee: "paper-trail-trailtie-and-request-cleanup"
blocked-by: null
---

## Context

Without the cleanup, the next request on a reused thread records the last user's name
(RFC § Design 3).

- `packages/activesupport/lib/execution-wrapper.ts:66` (`toComplete`); the
  `CurrentAttributes` precedent is `packages/trailties/lib/trailties/active-support.ts:125`.
- Jobs reach it through `app.reloader.wrap`
  (`packages/trailties/lib/trailties/active-job.ts:131`).
- The Node pool clears `Thread` locals only (`_ThreadPool` in
  `packages/rackup/lib/handler/node.ts`).
- Deprecators: `packages/actioncable/lib/engine.ts:41`.
- The compatibility check reads `ActiveRecord.gemVersion()`
  (`packages/activerecord/lib/gem-version.ts:3`), as the gem does.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/frameworks/rails.rb`, `frameworks/rails/railtie.rb` (36 lines)
- `lib/paper_trail/compatibility.rb` (51 lines)
- `spec/paper_trail/compatibility_spec.rb` (2 examples)

## Acceptance criteria

- [ ] The trailtie runs before `load_config_initializers`, loads `frameworks/active_record.rb` from `onLoad("active_record")`, and registers the deprecator. `Base` includes the model module once, whether or not the trailtie is used.
- [ ] It registers `executor.toComplete` to delete the `paper_trail` key.
- [ ] In a `*.trails.test.ts` file, on one reused thread: a second request sees no `whodunnit`, no `controllerInfo`, `enabled` true and every model enabled, also after a first request that raised.
- [ ] The same holds for a second job. Both tests fail if the hook is removed.
- [ ] A job performed inline inside a request leaves the request's `whodunnit` in place.
- [ ] The compatibility check is ported and called from `frameworks/active_record.rb`, which completes that file. It keeps its message and `PT_SILENCE_AR_COMPAT_WARNING`, and its spec passes.
