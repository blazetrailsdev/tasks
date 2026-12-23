---
title: "paper-trail: Vitest helpers in place of the RSpec file (withVersioning, beVersioned)"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-core
packages: []
deps: ["paper-trail-config-and-request-store"]
deps-rfc: []
est-loc: 240
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC Open question 1, option (a). If the operator picks (b), the same code stays in this
package's `test/` directory and is not exported.

The RSpec file turns versioning off before each test, resets the request state, and
turns versioning on for tests marked `versioning: true`. Custom matchers have a
precedent in `packages/vitest-matchers/lib/index.ts`. The two `have_a_version…`
matchers query, so they are async.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/frameworks/rspec.rb` (42 lines)
- `lib/paper_trail/frameworks/rspec/helpers.rb` (29 lines)

## Acceptance criteria

- [ ] `@blazetrails/paper-trail/vitest` registers the `beforeEach` reset and the matchers `beVersioned`, `haveAVersionWith` and `haveAVersionWithChanges`.
- [ ] `withVersioning(block)` turns versioning on for an async block and restores the earlier value when the block raises. A `describe` can turn it on for all its tests.
- [ ] `parity.config.ts` maps the two Ruby files to their TypeScript files, so `parity:api` counts them.
- [ ] Tests cover the reset, both forms of `withVersioning`, and the failure message of `beVersioned`. The other two matchers are tested in `paper-trail-dummy-models`.
