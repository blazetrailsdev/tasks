---
title: "rack: Lint reads a Headers' own frozen flag"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["rack"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbObjFrozenP` (`packages/ruby-compat/src/object.ts:111`) is `Object.isFrozen(obj)`. A ruby-compat `Hash` (a `Map`, which includes rack's `Headers`) keeps its frozen state in a private `#frozen` flag, set by `Hash#freeze` and read by `Hash#isFrozen` (`packages/ruby-compat/src/hash.ts:1119-1132`). `Object.isFrozen` never sees that flag. So `Rack::Lint::Wrapper#checkHeaders` (`packages/rack/src/lint.ts`, `if headers.frozen?`, `vendor/rack/v3.1.14/lib/rack/lint.rb:697`) passes a frozen `Headers`. The same goes for every other `frozen?` check written as `Object.isFrozen`. Since trails#9242, `checkHeaders` accepts a `Hash` through `rbObjIsKindOf(headers, Hash)`.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `rbObjFrozenP` no longer exists. `lint.ts` writes `Object.isFrozen` at `:215`, `:260`, `:403` and `:567`.
- The gap is still there: `Object.isFrozen(headers)` is false after `new Headers().freeze()`, because `Hash#freeze` cannot use `Object.freeze` (`packages/ruby-compat/lib/hash.ts:1226`).

## Acceptance criteria

- [ ] The `frozen?` checks in `lint.ts` that can receive a `Hash` read the state `Hash#freeze` sets, as `rb_obj_frozen_p` reads `FL_FREEZE` on any object (`vendor/ruby/v3.3.11/object.c:1301`).
- [ ] A lint test asserts `"headers object should not be frozen, but is"` for `new Headers().freeze()`.
