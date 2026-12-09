---
title: "Port the errors views (index, show and five partials)"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps:
  [
    "solid-errors-layout-and-style-partial",
    "solid-errors-locale-file",
    "solid-errors-error-to-markdown",
  ]
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §8. Seven templates under
`vendor/solid_errors/v0.9.1/app/views/solid_errors/errors/`, 221 lines:

- `index.html.erb:1-38` — the unresolved / resolved tabs (`link_to
errors_path(scope: …), class: class_names(…)` with
  `SolidErrors::Error::STATUS_TO_EMOJI`), the table, and `render partial:
"solid_errors/errors/row", collection: @errors, as: :error` (`:36`).
- `show.html.erb:1-11` — renders `solid_errors/errors/error` and
  `solid_errors/occurrences/collection`.
- `_error.html.erb:1-105` — strict locals `(error:, show_actions: true)`;
  `tag.section id: dom_id(error)`; the severity and status badges;
  `human_attribute_name` labels (`:severity`, `:status`, `:first_seen`,
  `:last_seen`, `:exception_class`, `:source`, `:project_root`, `:gem_root`);
  `error.occurrences.minimum(:created_at)` / `maximum` with `time_tag` and
  `time_ago_in_words`; `SolidErrors::BacktraceLine::RAILS_ROOT` (`:87`);
  `Gem.path.each` (`:96-98`).
- `_row.html.erb:1-30` — strict locals `(error:)`; reads the select aliases
  `error.occurrences_count` (`:15`) and `error.recent_occurrence` (`:18`),
  the latter parsed with `DateTime.strptime(…, "%Y-%m-%d %H:%M:%S.%N")` when
  it is a String.
- `_actions.html.erb:1-22` — the back link, `<template
id="error-markdown"><%= error.to_markdown %></template>`, the copy button,
  and the delete or resolve button.
- `_delete_button.html.erb:1-7`, `_resolve_button.html.erb:1-8` — strict
  locals `(error:)`; `button_to error_path(error), method: :delete` /
  `:patch`. The resolve button passes `params: { error: { resolved_at:
Time.now } }` (`_resolve_button.html.erb:2`), which `button_to` renders as a
  hidden field.

## Acceptance criteria

- [ ] Each template is ported to `.tse` under
      `app/views/solid-errors/errors/`, with the partial names it renders
      respelled to match (`"solid-errors/errors/row"`), and its strict
      locals declared the way trails' templates declare them, defaults
      included (`show_actions: true`).
- [ ] The static HTML and class attributes are unchanged from the gem; only
      the embedded code is translated.
- [ ] `_row` reads the two select aliases off the record. Records are not
      Proxies, so an alias that is not a column needs an explicit read; the
      PR body says which reader is used, and it is one Rails also has
      (`read_attribute` / `[]`), not an invented accessor.
- [ ] `recent_occurrence` arrives as a String on SQLite (an aggregate has no
      column type) and as a time on PostgreSQL. Both arms are kept, and the
      `strptime` format, with `%N`, parses what each trails adapter actually
      returns for `MAX(created_at)`. A test runs the index on each adapter.
- [ ] `time_ago_in_words(..., scope: "datetime.distance_in_words.short")`
      uses the engine's locale file.
- [ ] `to_markdown`, `minimum` and `maximum` are async in trails; the
      templates await them where trails' templates await, and no promise is
      interpolated as `[object Promise]`. A test asserts the rendered
      `<template id="error-markdown">` holds the markdown, HTML-escaped.
- [ ] `first_seen_at` / `last_seen_at` are `nil` for an error with no
      occurrences; the gem calls `.iso8601` on them unguarded. The port
      keeps that and a test records what an occurrence-less error's page
      does (the gem raises).
- [ ] `human_attribute_name(:first_seen)` and the other non-column labels
      fall back to the humanised name (`"First seen"`).
- [ ] `Gem.path` lists the project's `node_modules`, and the label rendered
      for `:gem_root` is what the gem renders; the row is not relabelled.
- [ ] `button_to` renders a form with the CSRF token and the `_method`
      override, and the resolve form submits a non-blank
      `error[resolved_at]`.
- [ ] A `.trails.test.ts` requests `GET /solid_errors` and
      `GET /solid_errors/:id` in the dummy app with two errors, one resolved,
      and asserts the tabs, one row per error with its count, the badges, and
      the right button on each.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/errors-views.trails.test.ts
pnpm --filter @blazetrails/solid-errors build
```
