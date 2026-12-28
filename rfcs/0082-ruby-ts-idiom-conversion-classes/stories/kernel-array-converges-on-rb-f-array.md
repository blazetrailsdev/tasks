---
title: "kernelArray call sites converge on ruby-compat's rbFArray"
status: draft
updated: 2026-10-18
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages:
  [
    "activerecord",
    "activemodel",
    "actionview",
    "activesupport",
    "actionpack",
    "activejob",
    "actionmailer",
    "devise",
  ]
deps: []
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#9039 added `["Kernel#Array", "rbFArray"]` to `RUBY_COMPAT_EXPORTS` (`packages/parity/lib/ruby-compat.ts`)
and converged `routing/mapper.ts` (`map_match`'s `check_via`, `Resource#actions` / `#available_actions`,
`mapper.rb:2145` and the `Array(@except)` / `Array(@only)` sites) onto ruby-compat `rbFArray`
(`Kernel#Array`, `vendor/ruby/v3.3.11/object.c:3825`). activesupport's `kernelArray`
(`packages/activesupport/lib/array-utils.ts:2`) is a second spelling of the same Ruby call and is still
named in 55 `lib` files: 37 in activerecord, 5 in activemodel, 4 in actionview, 3 in
activesupport, 2 each in actionpack and activejob, and 1 each in actionmailer and
devise. That is about 100 calls, 70 of them in activerecord. List them with
`git grep -n kernelArray -- 'packages/*/lib/*'`; four files import it under an alias (`Array` or `array`).
Checked against trails `296bd62ad9` on 2026-12-28.

This is one mechanical rename and fits one PR under the LOC ceiling. `kernelArray` can only be
deleted once the last caller is gone. If the PR grows past the ceiling, ship activerecord's 37
files first and file the other seven packages, with the deletion, as a second story.

## Acceptance criteria

- Every `kernelArray(...)` port of a Ruby `Array(...)` call uses `rbFArray`.
- `kernelArray` is deleted from activesupport if no caller remains.
- `pnpm parity:api:calls:args` and `pnpm parity:api:extra:gate` stay green.
