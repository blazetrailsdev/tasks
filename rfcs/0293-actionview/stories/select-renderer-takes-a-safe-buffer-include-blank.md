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

Rails writes the blank option's content from `include_blank` when it `is_a?(String)`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tags/select_renderer.rb:40`), and an
`ActiveSupport::SafeBuffer` is a String. trails tests `typeof options["includeBlank"] === "string"`
(`packages/actionview/lib/helpers/tags/select-renderer.ts`, `addOptions`), which is false for a
`SafeBuffer`, so `select(..., { includeBlank: htmlSafe("None") })` renders an empty option with the
label `" "` where Rails renders `None`. Found while typing `SelectOptions` (RFC 0486), which takes
a string or a flag and leaves `SafeBuffer` out until this is fixed.

## Acceptance criteria

- `addOptions` takes its String arm for a `SafeBuffer`.
- `selectTag`'s `includeBlank` and the `prompt` of both are checked for the same test, and fixed where they have it.
- `SelectOptions` and `SelectTagOptions` accept a `SafeBuffer` for `includeBlank` and `prompt`.
- A test in `packages/actionview/test/template/` covers it, and fails without the fix.
