---
title: "Data equality repeats the Struct walk"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

MRI gives `Data` and `Struct` one body each for `==` and `eql?`:
`#define rb_data_equal rb_struct_equal` (`vendor/ruby/v3.3.11/struct.c:1913`),
over `recursive_equal` (`struct.c:1366`), and `rb_data_eql` is `rb_struct_eql`
(`#define` at `struct.c:1933`), over `recursive_eql`.

In `packages/ruby-compat/lib/struct.ts`, `Struct` uses `recursiveEqual` (`:198`)
and `recursiveEql`, but `Data#equals` and `Data#eql` (`:557` on) write the walk
again inline over own properties, because a `Data` instance has no `RSTRUCT` slot
for `rstructGet` to read. The two copies drifted: trails#12149 had to add the same
promise `TypeError` to each.

## Acceptance criteria

- `Data#equals` and `Data#eql` run `recursiveEqual` and `recursiveEql`, the bodies
  `Struct` runs, and the inline copies and their `@inventedArm` receipt are gone.
- `Data` instances stay frozen, with unchanged member readers, `toH`, `inspect`
  and `hash`.
- The existing Struct and Data tests pass, including the promise cases in
  `packages/ruby-compat/test/rb-equal.trails.test.ts`.
