---
title: "Label only helpers as helpers, read bare turbo_stream templates and follow a params local"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11924
claim: "2026-12-27T03:59:43Z"
assignee: "app-migration-gems-level"
blocked-by: null
closed-reason: null
---

## Context

Three places where the controllers and views levels of `trails-parity` report the
wrong thing, found in the review of trails#11882. None occurs in writebook.

1. `packages/app-parity/lib/app-compare.ts:235` (`kindOf`) gives every `.rb`
   method of the views level the kind `helper`. A `.rb` class under
   `app/views/**`, or under `app/components/**` when `levels.views.paths` adds it
   (the README's own example), is counted under the "helpers" heading.
2. `packages/app-parity/lib/views.ts:8` (`FORMATS`) lacks `turbo_stream`, so a
   template with no handler, `index.turbo_stream`, is `blocked` with "trails has
   no renderer for it". turbo-rails registers the format
   (`vendor/turbo-rails/v2.0.23/lib/turbo/engine.rb:77`), and Rails renders a
   file with no handler as `raw`
   (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers.rb:13`).
3. `packages/app-parity/lib/controllers.ts:81` (`paramsPath`) reads only a chain
   written in one expression. A port written
   `const attrs = this.params.require("book") as Parameters; attrs.permit("title")`
   gives `*[title]`, so Rails' `permit book[title]` is `missing`. `params_path`
   in `packages/app-parity/lib/extract-ruby-app.rb:283` has the same limit for a
   Ruby local.

## Acceptance criteria

- Only methods under `app/helpers/**` have the kind `helper`. Methods of other
  `.rb` files in the views level are still counted, under their file.
- `index.turbo_stream` is matched by path like `.js` or `.svg`, and is `missing`,
  not `blocked`, when the port has no such file.
- A `permit` on a local bound to a `params` chain in the same method resolves to
  that chain's path on both the Ruby and the TypeScript side.
- `packages/app-parity/test/cli.test.ts` covers each case, and each new
  expectation fails before the fix.
- Writebook's controllers and views scores do not change.
