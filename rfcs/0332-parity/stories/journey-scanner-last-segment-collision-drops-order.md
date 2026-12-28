---
title: "The nested Journey::Scanner::Scanner gets no member-order check, because it loses its last-segment collision"
status: draft
updated: 2026-08-28
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The manifest builder no longer drops the whole bucket when two Ruby classes in a file share a last
segment: `resolveLastSegmentCollision`
(`packages/parity/lib/api-compare/rails-file-structure-collisions.ts`, trails#7206) gives the name to the
shallower class, and an unresolved collision fails the build. So the outer
`ActionDispatch::Journey::Scanner` has its member order enforced again.

The nested one does not. `ActionDispatch::Journey::Scanner::Scanner < StringScanner`
(`actionpack/lib/action_dispatch/journey/scanner.rb:20`) is ported as
`static Scanner = class Scanner` (`packages/actionpack/lib/action-dispatch/journey/scanner.ts:17`), and
its bucket is discarded as the loser of the collision, so nothing orders its members.

## Acceptance criteria

- The nested class keeps its own bucket, for example under the parent-qualified key `Scanner.Scanner`
  that `qualifyByParent` already gives a tied collision.
- The rule reads that key for a `static X = class` seat, and `journey/scanner.ts` is green under it.
