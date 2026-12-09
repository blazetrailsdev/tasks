---
title: "Port the occurrences views and the collection test"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps: ["solid-errors-errors-views"]
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §8. Three templates under
`vendor/solid_errors/v0.9.1/app/views/solid_errors/occurrences/`, 145 lines:

- `_collection.html.erb:1-63` — `titled ||= false` (`:1`); the count summary
  with three arms (`page.count` zero, one page, several, `:11-18`); the
  First / Previous / Next / Last links inside `nav[aria-label=Pages]`, each
  `url_for(page: …, items: params[:items])` or a disabled element
  (`:22-44`); then the occurrences, or an empty state with an
  `svg.bi-list-ul` and "No occurrences yet…" (`:51-61`).
- `_occurrence.html.erb:1-68` — `open ||= defined?(occurrence_counter) ?
occurrence_counter.zero? : true` (`:3`); `tag.section id:
dom_id(occurrence)`; `tag.details open: open`; `time_tag` and
  `time_ago_in_words`; the context table with
  `SolidErrors::Occurrence.human_attribute_name(key)` (`:13-22`); the two
  toggle buttons with `data-occurrence-id` (`:31`, `:37`);
  `#backtrace-application-<id>` with either a "No application code in
  backtrace" message and a `button[data-backtrace-toggle=full]` or the
  application lines rendered as a collection (`:43-53`);
  `#backtrace-full-<id>` `hidden`, with every line (`:56-59`).
- `_backtrace_line.html.erb:1-14` — `tag.details open: open`; the file's
  dirname and basename, number and method, or the unparsed line; the source
  excerpt with the frame's line highlighted
  (`n == line.filtered_number.to_i`).

Test: `vendor/solid_errors/v0.9.1/test/views/solid_errors/occurrences_collection_test.rb`
(1): "an empty list of occurrences says so", an `ActionView::TestCase` that
renders the collection partial with `occurrences:
SolidErrors::Occurrence.none, page: nil`.

## Acceptance criteria

- [ ] Each template is ported to `.tse` under
      `app/views/solid-errors/occurrences/` (`_backtrace-line.html.tse` for
      `_backtrace_line`), with its static HTML unchanged.
- [ ] `titled ||= false` and `open ||= …` keep `||=` on an optional local: an
      absent local and an explicit `false` both take the default. The
      `defined?(occurrence_counter)` arm is true only when the partial is
      rendered as a collection.
- [ ] The pagination links are built with `url_for` over the current request
      and only `page` and `items`. Request params named like `url_for`
      options (`script_name`, `host`, `protocol`, `port`, `anchor`) do not
      reach the URL; `errors_controller_test.rb:24-37` asserts it, and this
      story's own test covers it first.
- [ ] With `items` absent, `items: params[:items]` is `nil` and the key is
      omitted from the query string.
- [ ] `page` may be `nil` (the test passes it); the partial reads `page`
      only inside `if titled`.
- [ ] `occurrences.any?` is a query in trails; it is awaited, and
      `Occurrence.none` renders the empty state without touching the
      database.
- [ ] `occurrence.context&.each` iterates the stored object's string keys,
      and `human_attribute_name("job_id")` renders `"Job"`-style labels as
      Rails does for an unknown attribute (`"Job"` for `"job_id"`); pin the
      four keys the subscriber writes.
- [ ] `File.dirname` / `File.basename` are ruby-compat's, on the filtered
      file (`[PROJECT_ROOT]/app/…`).
- [ ] The source excerpt iterates `line.source` in line order, and the
      highlighted row is the frame's line.
- [ ] `test/views/solid-errors/occurrences-collection.test.ts` ports the test
      under its name on trails' `ActionView::TestCase`
      (`packages/actionview/lib/test-case.ts`).
- [ ] A `.trails.test.ts` renders an occurrence with a mixed backtrace and
      asserts the application block, the hidden full block and the open
      state of the first line.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/views
pnpm --filter @blazetrails/solid-errors build
```
