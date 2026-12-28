---
title: "tse-tracker-static-dependency-keeps-a-snake-case-directory"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "tse-tracker-static-dependency-keeps-a-snake-case-directory"
blocked-by: null
closed-reason: null
---

## Context

`TSETracker#addStaticDependency`
(`packages/actionview/lib/dependency-tracker/tse-tracker.ts:109`, Rails
`vendor/rails/v8.1.4.1/actionview/lib/action_view/dependency_tracker/erb_tracker.rb:118`)
pushes a literal dependency as it is written. trails keeps view directories
kebab-case, and `PartialRenderer#findTemplate`
(`packages/actionview/lib/renderer/partial-renderer.ts`) dasherizes the
directory before its lookup, so `<%= render "my_things/thing" %>` renders
`my-things/_thing.html.tse`. `Digestor.findTemplate` looks the name up as given,
so the dependency is a `Missing` node and the partial's content is not in the
digest. Editing the partial leaves the caller's cached fragment stale.

Reproduced on trails#11524 with a `FixtureResolver` holding `a/show.html.tse`
and `my-things/_thing.html.tse`, calling `DetailsKey.clear()` between runs:

- `render "my_things/thing"`: child is `Missing:my_things/thing`; changing the
  partial's body does not change `Digestor.digest` of `a/show`.
- `render "my-things/thing"`: child is `Partial:my-things/thing`; the digest
  changes.

`RubyTracker` is not affected: `packages/actionview/lib/render-parser.ts`
dasherizes the directory. `TSETracker#addDynamicDependency` already dasherizes
the plural it derives.

## Acceptance criteria

- `TSETracker` answers `my-things/thing` for a literal `render "my_things/thing"`,
  the same name `RubyTracker` answers, keeping a leading `_` on a path segment as
  `PartialRenderer#findTemplate` does.
- A digestor test with a snake_case literal render shows the digest changing when
  the partial's body changes, and fails before the fix.
- No new public helper; the ported method names and branches stay as they are.
