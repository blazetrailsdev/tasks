---
title: "Error page shows the template line number and source extract for .tse errors"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11227
claim: "2026-12-07T14:24:22Z"
assignee: "fallback-turn-blocking-waits-release-children"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). For a template error the 500 page reads "Showing /app/views/trails/show.html.tse where line # raised:" with no number and no source extract; the backtrace points at compiled `show.html.tse?1:36:23` instead of template line 4. Rails' `ActionView::Template::Error#line_number` / `source_extract` and the rescues template supply both (`vendor/rails/v8.0.5.2/actionview/lib/action_view/template/error.rb`).

## Acceptance criteria

- [ ] Compiled TSE positions map back to template lines (source map or line table from the compiler)
- [ ] The error page shows the line number and the source extract, as Rails does
- [ ] A test renders a broken `.tse` and asserts the reported line
