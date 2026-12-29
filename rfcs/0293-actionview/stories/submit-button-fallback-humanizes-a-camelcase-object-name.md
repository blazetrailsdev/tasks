---
title: "Humanize a camelCase object name in the submit button's fallback"
status: draft
updated: 2026-12-29
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`FormBuilder#submitDefaultValue` (`packages/actionview/lib/helpers/form-helper.ts:948`) falls back to
`humanize(this.objectName)`, as Rails' `@object_name.to_s.humanize` does
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_helper.rb:2688`). Rails' object name is snake_case. In
trails it can be camelCase, so `formWith({ url: "/", scope: "blogPost" }, (f) => f.submit())` renders "Save Blogpost"
where Rails renders "Save Blog post" for `scope: :blog_post`. trails#11999 (finding 31 of its review) fixed the same
problem in `labelTag`, `Tags::Label` and the two placeholders, by underscoring each word of the name first.

## Acceptance criteria

- `f.submit()` with `scope: "blogPost"` and no model renders "Save Blog post", and a scope holding `-` or `::` renders
  as `humanize` alone does.
- The I18n keys `helpers.submit.<object_name>.<key>` are unchanged.
- A test in `packages/actionview/test/template/form-helper.trails.test.ts` covers it.
