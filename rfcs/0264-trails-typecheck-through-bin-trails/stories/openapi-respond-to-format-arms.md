---
title: "openapi-respond-to-format-arms"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11049
claim: "2026-12-03T14:43:51Z"
assignee: "materialize-hoist-keeps-activerecord-base-distinct"
blocked-by: null
closed-reason: null
---

## Context

From openapi-rails-app-idiom-survey: 197 `respond_to do |format|` blocks across
Solidus (63), Forem (72), Discourse (42), Mastodon (18), Chatwoot (2), above the
idiom median. `findRenders` in `packages/trails-tsc/lib/plugins/openapi.ts`
visits a `respondTo` block's arrow bodies as ordinary code, so a `format.json`
render and a `format.html` redirect land on one operation with no media type
split.

Rails: `ActionController::MimeResponds#respond_to`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/mime_responds.rb:191-218`).

## Acceptance criteria

- A render inside a `format.json` arm documents `application/json`; a
  `format.html` arm contributes no JSON body (only its status/redirect).
- A fixture with a `respondTo` block carrying both arms is covered.
