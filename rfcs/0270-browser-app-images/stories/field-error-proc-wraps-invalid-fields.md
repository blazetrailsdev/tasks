---
title: "Invalid fields are wrapped by field_error_proc and highlighted"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11227
claim: "2026-12-07T14:24:22Z"
assignee: "fallback-turn-blocking-waits-release-children"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). "Name can't be blank" shows in the error summary but the Name input is not marked. Rails wraps invalid fields via `ActionView::Base.field_error_proc` (`<div class="field_with_errors">`, `vendor/rails/v8.0.5.2/actionview/lib/action_view/helpers/active_model_helper.rb`, `base.rb`). Check whether trails' `ActiveModelInstanceTag` path runs in the playground and whether the starter stylesheet styles it.

## Acceptance criteria

- [ ] A form field for an attribute with errors is wrapped by `field_error_proc` as in Rails
- [ ] The playground starter CSS highlights `.field_with_errors`
- [ ] Ported/affected Rails tests in `active_model_helper_test.rb` pass
