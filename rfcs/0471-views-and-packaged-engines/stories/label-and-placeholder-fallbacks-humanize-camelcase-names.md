---
title: "label-and-placeholder-fallbacks-humanize-camelcase-names"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "label-and-placeholder-fallbacks-humanize-camelcase-names"
blocked-by: null
closed-reason: null
---

## Context

`ActiveModel::Translation#human_attribute_name` and `ActiveModel::Error.full_message` now humanize a camelCase
attribute as Rails humanizes its snake_case spelling (`humanize(underscore(attribute))`). Three actionview fallbacks
still humanize the camelCase name as it is, so over an object with no model `fullName` renders "Fullname" where Rails
renders "Full name":

- `packages/actionview/lib/helpers/tags/label.ts:48`
  (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tags/label.rb`, `content ||= @method_name.humanize`)
- `packages/actionview/lib/helpers/tags/text-field.ts:39` and `text-area.ts:37`
  (`tags/placeholderable.rb`, `placeholder ||= @method_name.humanize`)

`packages/actionview/lib/helpers/form-tag-helper.ts:194` (`label_tag`'s `name.to_s.humanize`) has the same fallback.

## Acceptance criteria

- Each of the four sites answers Rails' text for a camelCase name ("Full name"), and a trails test covers each.
