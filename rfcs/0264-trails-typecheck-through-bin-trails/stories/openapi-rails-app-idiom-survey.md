---
title: "Survey public Rails apps to rank the OpenAPI params and response stories"
status: claimed
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: []
deps: []
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Context

The OpenAPI params and response stories in this RFC were chosen from reading
the generator, not from how Rails apps write controllers. Count idioms in
public Rails apps (for example Mastodon, Discourse, GitLab, Forem, Solidus,
Chatwoot) to rank them. This is a measurement: no code from those apps is
ported.

## Acceptance criteria

- A report (trailmap audit) with per-app counts of: `params.require(...).permit`
  (nested, arrays, `permit!`), `params[:x]` / `params.fetch` in GET actions,
  pagination and filtering gems (Kaminari, Pagy, Ransack), `render json:`,
  serializer and jbuilder use, `head`, `redirect_to`, `rescue_from`,
  `respond_to` branches, request/response header access.
- The report ranks this RFC's open OpenAPI stories by that frequency, and files
  a story for any idiom above the median that none covers.
