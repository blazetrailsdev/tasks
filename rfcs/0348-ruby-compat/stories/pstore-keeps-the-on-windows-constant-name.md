---
title: "PStore keeps the ON_WINDOWS constant name"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/pstore.ts:309` (`saveData`) tests
`/mswin|mingw|bccwin|wince/.test(RUBY_PLATFORM())` inline. Ruby names it:
`ON_WINDOWS`, a private constant above `save_data`
(`vendor/ruby/v3.3.11/lib/pstore.rb:676-677`, read at `:683`). trails#11793
dropped the name because `RUBY_PLATFORM()` at module load threw where no
filesystem adapter is registered, as in the playground's type-checker worker.

Converged shape: a module-private `let ON_WINDOWS: boolean | null = null`,
filled on first use as `EMPTY_MARSHAL_CHECKSUM` is in the same file, with
`saveData` reading `this.ultraSafe && !ON_WINDOWS`.

## Acceptance criteria

- `saveData` reads `ON_WINDOWS`, and the pattern is no longer inline.
- "loads before a filesystem adapter is registered"
  (`packages/ruby-compat/test/pstore.trails.test.ts`) still passes.
