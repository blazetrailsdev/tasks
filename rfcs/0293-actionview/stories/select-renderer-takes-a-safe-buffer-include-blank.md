---
title: "select-renderer-takes-a-safe-buffer-include-blank"
status: draft
updated: 2027-01-01
rfc: "0293-actionview"
cluster: null
packages: []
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

An `ActiveSupport::SafeBuffer` is a String in Ruby. Four places in trails test
`typeof x === "string"` where Rails tests for a String, so a `SafeBuffer` takes the wrong arm.
Ruby paths are under `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/`, trails paths
under `packages/actionview/lib/helpers/`.

| Rails                                       | trails                                  | Today                                                                                                |
| ------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `add_options`, `tags/select_renderer.rb:40` | `addOptions`, `tags/select-renderer.ts` | `select(..., { includeBlank: htmlSafe("None") })` renders an empty option labelled `" "`, not `None` |
| `prompt_text`, `form_options_helper.rb:843` | `promptText`, `form-options-helper.ts`  | a `SafeBuffer` prompt renders `Please select`                                                        |
| `prompt_text`, `date_helper.rb:903`         | `promptText`, `date-helper.ts`          | `selectYear(null, { prompt: { year: htmlSafe("Pick &mdash;") } })` renders `Year`                    |
| `prompt_option_tag`, `date_helper.rb:1176`  | `promptOptionTag`, `date-helper.ts`     | `selectYear(null, { prompt: htmlSafe("Pick &mdash;") })` renders `Year`                              |

`selectTag` has no such test and already takes a `SafeBuffer`. RFC 0486 left `SafeBuffer` out of
`SelectOptions` and of `DateSelectOptions.prompt` until this is fixed.

## Acceptance criteria

- Each of the four takes its String arm for a `SafeBuffer`, as Rails does.
- `SelectOptions` accepts a `SafeBuffer` for `includeBlank` and `prompt`, and `DateSelectOptions` for `prompt`, also per part.
- Tests in `packages/actionview/test/template/` cover the four, and fail without the fix.
