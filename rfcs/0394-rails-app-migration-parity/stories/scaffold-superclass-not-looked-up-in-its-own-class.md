---
title: "scaffold-superclass-not-looked-up-in-its-own-class"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12052
claim: "2026-12-30T01:47:32Z"
assignee: "app-migration-readiness-table-names-apply-app-acronyms"
blocked-by: null
closed-reason: null
---

## Context

`homeOf` in `packages/app-parity/lib/scaffold.ts` looks a superclass up in the scopes of the class
itself, innermost first. Ruby evaluates a superclass before it opens the class, so its own nested
constants are not in scope. For

```ruby
class Ring < Base
  class Base < Ring; end
end
```

`trails-parity scaffold` reads the superclass of `Ring` as `Ring::Base`, and writes two classes that
extend each other: `tsc` reports TS2506 and TS2449 and the file does not load. `ScaffoldedFile#classFor`
and `#overridden` both resolve a superclass this way. Found in trails while adding
`scaffold-overrides-with-different-keywords`, whose test covers only that the scaffold ends.

## Acceptance criteria

- A superclass is resolved in the scopes that enclose the class, not in the class itself, so the
  example extends the top-level `Base`, or a declared constant when the app has none.
- `packages/app-parity/test/scaffold.test.ts` covers it, typechecks the file and fails without the
  change.
