---
title: "shared-tracker-tests-run-against-ruby-tracker"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11524
claim: "2026-12-17T13:19:11Z"
assignee: "shared-tracker-tests-run-against-ruby-tracker"
blocked-by: null
closed-reason: null
---

## Context

Rails runs `SharedTrackerTests` against both trackers: `ERBTrackerTest` and `PrismRubyTrackerTest` (`vendor/rails/v8.1.4.1/actionview/test/template/dependency_tracker_test.rb:84-300,302-308,376-383`). `packages/actionview/test/template/dependency-tracker.test.ts` runs the shared tests against `TSETracker` only. trails#11524 ported `RubyTracker` and made it the `load_defaults "8.1"` tracker.

With `makeTracker` switched to `RubyTracker`, 27 of the 29 tests in that file pass. The other two:

- `dependency of template layout standalone`: the source uses `render layout: 'messages/layout' do`, which the TSE compiler rejects (blocks need arrow syntax).
- `finds dependencies for all kinds of identifiers`: `RubyTracker` answers `instance-variables/instance_variable`, because `partialToVirtualPath` (`packages/actionview/lib/render-parser.ts`) dasherizes the directory; `TSETracker` answers `instance_variables/instance_variable`. The two trackers disagree on the directory casing.

## Acceptance criteria

- The shared tests run against both trackers, under Rails' names.
- The two trackers agree on the directory casing for an identifier dependency.
- `parity:test` deltas are non-negative.
