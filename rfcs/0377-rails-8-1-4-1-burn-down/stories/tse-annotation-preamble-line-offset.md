---
title: "tse-annotation-preamble-line-offset"
status: blocked
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-17T00:08:30Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: "Needs an operator ruling: per-annotation-mode compiled module + loader, or ratify the source-mapped line as permanent (story AC 1)."
closed-reason: null
---

## Context

Rails v8.1.4.1 changed the annotation preamble in `ERB#call` to
`@output_buffer.safe_append='<!-- BEGIN #{template.short_identifier}\n-->';`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb.rb:89`).
The literal newline adds a line to the compiled Ruby that `compile`'s
`module_eval` offset does not account for, so an error on template line 1 is
reported as line 2. `RenderTest > line offset with annotations enabled`
(`vendor/rails/v8.1.4.1/actionview/test/actionpack/controller/render_test.rb:1533-1545`)
went from `"1"` to `"2"`.

trails emits the same preamble text (`packages/actionview/lib/template/handlers/tse.ts`,
`packages/trails-tsc/lib/plugins/tse.ts`), but `@blazetrails/tse-compiler`'s
`emitJs` (`packages/tse-compiler/lib/emit-js.ts`, `push`) records a source-map
line mapping for every template node, so the preamble's line never shifts the
reported template line, and the TS twin
(`packages/actionview/test/actionpack/controller/render.test.ts:1463-1471`)
still asserts `"1"`. The row stays in `vendor/rails/bump-ledger/rails.tests.json`.

Converging means shifting the emitter's `srcLine` mappings by the preamble's
line count when annotations are on, making a backtrace name the wrong template
line as Rails 8.1 does. Shifting the mappings alone is not enough. One precompiled module serves both
annotation modes: the preamble is a run-time
`if (__view.annotateRenderedViewWithFilenames)` branch in `tseHandlerScope`
(`packages/trails-tsc/lib/plugins/tse.ts`), while the module's source map is
fixed at build time. A shift would also move every un-annotated error and break
`test_line_offset` (`render_test.rb:828-834`, `"1"`). Converging needs a
module per annotation mode (and a loader that picks one), or an operator ruling
that ratifies the source-mapped line as permanent.

## Operator ruling (2026-12-18)

Keep trails' line. With annotations on, an error on template line 1 is reported
as line 1, not Rails 8.1's line 2. Rails' `"2"` is a side effect of the
preamble's literal newline, and reproducing it would need a compiled module per
annotation mode plus a loader. Record this as a permanent, ratified difference.

## Acceptance criteria

- [ ] The ruling is recorded in `packages/actionview/CLAUDE.md`, citing
      `vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb.rb:89`
      and `vendor/rails/v8.1.4.1/actionview/test/actionpack/controller/render_test.rb:1533-1545`.
- [ ] `RenderTest > line offset with annotations enabled` keeps asserting `"1"`
      and carries a receipt that cites that section.
- [ ] The `line offset with annotations enabled` row is gone from
      `vendor/rails/bump-ledger/rails.tests.json`.
