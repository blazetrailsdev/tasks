---
title: "openapi-responses-from-jbuilder-templates"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11049
claim: "2026-12-03T14:43:51Z"
assignee: "materialize-hoist-keeps-activerecord-base-distinct"
blocked-by: null
closed-reason: null
---

## Context

From openapi-rails-app-idiom-survey: 622 `.jbuilder` view files across Chatwoot
(389), Solidus (118) and Forem (115), and serializer-backed `render json:` in
Discourse (530) and Mastodon (243). `packages/trails-tsc/lib/plugins/openapi.ts`
documents a response body only from `this.render({ json: ... })`
(`findRenders`), so an action that renders its implicit or named
`@blazetrails/jbuilder` template gets no 200 schema.

Rails renders the template by action name when the action renders nothing
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/implicit_render.rb`).

## Acceptance criteria

- An action with no explicit render whose `<controller>/<action>.json.jbuilder`
  template exists documents a 200 `application/json` response, typed from the
  template's declared locals/result type where one exists, else untyped with a warning.
- A fixture covers an implicit and an explicit `render("show")` jbuilder render.
