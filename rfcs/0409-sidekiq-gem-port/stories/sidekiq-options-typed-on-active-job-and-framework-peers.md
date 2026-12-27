---
title: "Type sidekiqOptions on Active Job classes, and take the framework as peers"
status: in-progress
updated: 2026-12-27
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-rails
packages: ["sidekiq"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: sidekiq#3
claim: "2026-12-27T14:56:26Z"
assignee: "sidekiq-options-typed-on-active-job-and-framework-peers"
blocked-by: null
closed-reason: null
---

## Context

Found by installing the port into trailmap (`package.json`, `lib/active-job/queue-adapters/sidekiq-adapter.ts:31`).

- `ActiveJob::Base` takes `sidekiq_options` once the adapter is loaded, and does at run time here, but TypeScript rejects `this.sidekiqOptions(...)` in a job class.
- Every framework package is an exact-version dependency, so an app on any other trails version installs a second copy of the framework, and the adapter registers itself on the copy the app does not use.

## Acceptance criteria

- [ ] An Active Job class can call `sidekiqOptions` in an app that only imports `@blazetrails/sidekiq`, and it typechecks.
- [ ] The framework packages are peer dependencies, and the release-bump workflow still moves the versions tested against.
