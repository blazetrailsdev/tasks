---
title: "Port the engine routes and SolidErrors::ErrorsController"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps: ["solid-errors-application-controller-and-page"]
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §7.

- `vendor/solid_errors/v0.9.1/config/routes.rb:1-5` —
  `get "/", to: "errors#index", as: :root` and
  `resources :errors, only: [:index, :show, :update, :destroy], path: ""`.
- `vendor/solid_errors/v0.9.1/app/controllers/solid_errors/errors_controller.rb:1-67`:
  - `:3-7` — `around_action :use_english_when_available`,
    `before_action :set_error, only: %i[show update destroy]`,
    `helper_method :error_scope`.
  - `:10-21` — `index`: `error_scope.resolved? ? Error.resolved :
Error.unresolved`, joined to occurrences, selecting
    `errors_table[Arel.star]`, `occurrences_table[:created_at].maximum.as("recent_occurrence")`
    and `occurrences_table[:id].count.as("occurrences_count")`, grouped by
    the error id, ordered `recent_occurrence: :desc`.
  - `:24-27` — `show`: a `Page` over the occurrences, then
    `offset(...).limit(...).order(created_at: :desc)`.
  - `:30-33` — `update`: `@error.update!(error_params)`, redirect to
    `errors_path` with the notice `"Error marked as resolved."`.
  - `:36-43` — `destroy`: destroy and redirect to
    `errors_path(scope: :resolved)` with `"Error deleted."` when resolved,
    else redirect to `error_path(@error)` with the alert
    `"You must resolve the error before deleting it."`.
  - `:48-65` — private `error_params`, `set_error`,
    `use_english_when_available`, `error_scope`.

The gem's controller tests all render views and land in
`solid-errors-errors-controller-test`. This story tests the two actions that
redirect.

## Acceptance criteria

- [ ] `config/routes.ts` draws both routes on `SolidErrors.Engine.routes`, and
      the dummy app's `config/routes.ts` gains
      `mount(SolidErrors.Engine, { at: "/solid_errors" })` on a two-space
      indented line (`solid-errors-error-to-markdown` reads it).
- [ ] `resources … path: ""` generates `GET /`, `GET /:id`, `PATCH`/`PUT
/:id` and `DELETE /:id`, with the named helpers `errors_path` and
      `error_path` as trails spells them; the root route's name is `root`.
- [ ] `index` builds the relation with Arel as written: `Arel.star`,
      `maximum.as(...)`, `count.as(...)`, `group(errors_table[:id])`. The
      order key `recent_occurrence` is the select alias, not a column. The
      generated SQL runs on SQLite, PostgreSQL and MariaDB; a `.trails.test.ts`
      asserts the row order and both aliased values on each.
- [ ] `error_scope` is an `ActiveSupport::StringInquirer` over
      `params[:scope] || "unresolved"`, and `error_scope.resolved?` is read
      through the inquirer's ratified dispatch, not a string comparison.
- [ ] `show` awaits `Page.new(@error.occurrences, params)` and assigns
      `@page` and `@occurrences` as instance variables the views read.
- [ ] `error_params` is `params.require(:error).permit(:resolved_at)`.
- [ ] `use_english_when_available` wraps the action in
      `I18n.with_locale(:en)` only when `I18n.locale_available?(:en)`, and
      awaits the action inside it, so the locale covers the render.
- [ ] `set_error` uses `Error.find`, so a missing id is
      `ActiveRecord::RecordNotFound` and a 404.
- [ ] The four private methods are `@internal`; `error_scope` is also a
      helper method the views call.
- [ ] `test/errors-controller.trails.test.ts` covers: `PATCH` with
      `error[resolved_at]` resolves and redirects with the notice; `DELETE`
      of a resolved error deletes it and its occurrences and redirects to the
      resolved scope; `DELETE` of an unresolved error redirects back with the
      alert and deletes nothing; an unknown id is 404.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/errors-controller.trails.test.ts
pnpm parity:changed
```
