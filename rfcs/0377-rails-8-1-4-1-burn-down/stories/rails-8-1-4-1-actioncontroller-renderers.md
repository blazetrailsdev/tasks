---
title: "rails-8-1-4-1-actioncontroller-renderers"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11487
claim: "2026-12-15T23:21:24Z"
assignee: "http-cache-last-modified-is-a-time"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/renderers.rb`
changed from v8.0.5.2 and has no bump-ledger row (surfaced by
`rails-8-1-4-1-actioncontroller`):

- `DeprecatedEscapeJsonResponses#escape_json_responses=` prepended onto the
  singleton class, and `class_attribute :escape_json_responses,
instance_writer: false, instance_accessor: false, default: true`.
- `_render_to_body_with_renderer` / the `:json` renderer:
  `json_options[:escape] ||= false if !self.class.escape_json_responses? && options[:callback].blank?`.
- `add :markdown do |md, options| ... end` (new renderer; `self.content_type = :md`).
- `self.content_type = :js` / `:json` / `:xml` symbols in place of `Mime[...]`
  (these rely on the Symbol arm of `Response#content_type=`, ported in
  `packages/actionpack/lib/action-dispatch/http/response.ts`).

TS: `packages/actionpack/lib/action-controller/metal/renderers.ts`.

Upstream tests with no TS twin:

- `vendor/rails/v8.1.4.1/actionpack/test/controller/render_json_test.rb`:
  `render json with callback escapes js chars`,
  `render json with new default and without callback does not escape js chars`,
  `render json with optional escape option is not deprecated`,
  `render json with redundant escape option is deprecated`,
  `set escape json responses class method is deprecated`,
  `set escape json responses controller method is deprecated`.
- `vendor/rails/v8.1.4.1/actionpack/test/controller/renderers_test.rb`:
  `RenderersTest > rendering markdown` (with `MarkdownRenderable#to_markdown`
  and `type.md` in `respond_to_mime`).

## Acceptance criteria

- [ ] `renderers.ts` converged to v8.1.4.1 `renderers.rb` (escape_json_responses class attribute and its deprecation prepend, the `:markdown` renderer, Symbol content types).
- [ ] The six render-json tests and `rendering markdown` are ported under Rails' names in `render-json.test.ts` / `renderers.test.ts`.
