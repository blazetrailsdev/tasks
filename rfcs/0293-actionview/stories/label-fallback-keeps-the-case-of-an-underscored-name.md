---
title: "Pass a name that already has an underscore to humanize as written"
status: in-progress
updated: 2026-12-29
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11999
claim: "2026-12-29T05:45:58Z"
assignee: "label-fallback-keeps-the-case-of-an-underscored-name"
blocked-by: null
closed-reason: null
---

## Context

trails#11999 underscores each word of a camelCase name before it reaches `humanize`, in the label and placeholder
fallbacks: `packages/actionview/lib/helpers/form-tag-helper.ts` (`labelTag`), `helpers/tags/label.ts`,
`helpers/tags/text-field.ts` and `helpers/tags/text-area.ts`. `underscore` also downcases, so `labelTag("user_ID")`
becomes `user_id` and `humanize` drops the `_id`: it renders "User". Rails passes the name to `humanize` as written
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_tag_helper.rb:288`, `tags/label.rb:24`,
`tags/placeholderable.rb:17`), whose `end_with?("_id")` is case-sensitive
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/methods.rb:142`), and renders "User id". Only names
that mix `_` with capitals are affected (finding 33 of the review).

## Acceptance criteria

- A word that already holds a `_` reaches `humanize` as written at all four sites, so `labelTag("user_ID")` and
  `label("post", "user_ID")` render "User id", and both placeholders follow.
- `publishedOn` still renders "Published on", `userId` "User" and `user-email` "User-email".
- `packages/actionview/test/template/form-helper.trails.test.ts` covers `user_ID`.
