---
title: "An error beside a layout yield in an output tag maps to the start of the expression"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12170
claim: "2027-01-01T16:22:08Z"
assignee: "tse-class-after-a-function-with-a-generic-return-type-does-not-parse"
blocked-by: null
closed-reason: null
---

## Context

Left over from trails#12152, which fixed the columns after an `await`. `main` had it before that PR.

An error in an output tag that also holds a layout `yield` inside a larger expression maps to the start of the expression, not to the name at fault. In `<%= take(yield, nope) %>` `nope` is at column 16 and is reported at column 4. `<%= take(nope, yield) %>` and `<%= take(yield("x"), nope) %>` do the same. Without the `yield`, `<%= take(a, nope) %>` is right.

`embeddedYields` in `packages/trails-tsc/lib/plugins/tse.ts` rewrites each `yield` to `context.yield` or `context.yield()` while the tag is emitted. `lineMappings` in the same file looks for the author's text with `pieces[0].indexOf(anchor, emitted)`, does not find it, and returns one mapping at the end of the line (`at === -1`). `tsePosition`'s segments in `packages/tsc-core/lib/tse-position.ts` then hold only the tag's start column.

Rails maps an error's columns through the tag's tokens (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb.rb:43-63`, `translate_location`, with `find_offset`), and emits `yield` as the author wrote it, so the column holds on either side of it.

## Acceptance criteria

- `nope` maps to its own column in `<%= take(yield, nope) %>`, `<%= take(nope, yield) %>`, `<%= take(yield("x"), nope) %>` and a tag with two `yield`s, on one line and when the tag spans lines.
- The same holds where the tag also has an `await`, or the template has a block in a synchronous function.
- The cases are in `packages/trails-tsc/test/plugins/tse.test.ts` and fail on `main`.
