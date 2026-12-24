---
title: "paper-trail: Vitest helpers in place of the RSpec file (withVersioning, beVersioned)"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-model-config"]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11779
claim: "2026-12-24T01:10:00Z"
assignee: "paper-trail-vitest-helpers"
blocked-by: null
---

## Context

The operator ruled that the RSpec helpers are ported as a Vitest entry and the Cucumber
helper is not ported (RFC Open question 1).

The RSpec file turns versioning off before each test, resets the request state, and
turns versioning on for tests marked `versioning: true`. Custom matchers have a
precedent in `packages/vitest-matchers/lib/index.ts`. The two `have_a_version…`
matchers call `where_object*`, so they come with `paper-trail-where-object-queries`.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/frameworks/rspec.rb` (42 lines)
- `lib/paper_trail/frameworks/rspec/helpers.rb` (29 lines)

## Acceptance criteria

- [ ] `@blazetrails/paper-trail/vitest` registers the `beforeEach` reset and the `beVersioned` matcher.
- [ ] `withVersioning(block)` turns versioning on for an async block and restores the earlier value when the block raises. A `describe` can turn it on for all its tests.
- [ ] `parity.config.ts` maps the two Ruby files to their TypeScript files, so `parity:api` counts them.
- [ ] Tests cover the reset, both forms of `withVersioning`, and the failure message of `beVersioned`.
