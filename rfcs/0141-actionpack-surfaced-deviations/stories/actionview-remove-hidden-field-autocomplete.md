---
title: "actionview-remove-hidden-field-autocomplete"
status: draft
updated: 2026-12-11
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActionView::Base.remove_hidden_field_autocomplete` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/base.rb:187`, `cattr_accessor`) is not ported. Four Rails bodies guard `autocomplete="off"` with it: `helpers/tags/check_box.rb:62`, `helpers/tags/hidden_field.rb:8`, `helpers/form_tag_helper.rb:309` and `helpers/url_helper.rb:345`. The trails ports set the attribute unconditionally. trails#11344 found this.

## Acceptance criteria

- `removeHiddenFieldAutocomplete` is a class attribute on `ActionView::Base`, and all four sites keep Rails' `unless` guard.
