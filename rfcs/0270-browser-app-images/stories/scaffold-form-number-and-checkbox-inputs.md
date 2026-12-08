---
title: "Scaffold form uses number and checkbox fields from the first render"
status: in-progress
updated: 2026-12-08
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11255
claim: "2026-12-08T11:49:55Z"
assignee: "error-page-template-line-on-non-v8-stacks"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). On the first `/trails/new` render, `length_miles` (decimal) and `difficulty` (integer) render as text inputs; after a failed submit `difficulty` becomes a number spinner. Rails' scaffold `_form` template uses `attribute.field_type` (`number_field` for integer/decimal/float, `check_box` for boolean; `vendor/rails/v8.0.5.2/railties/lib/rails/generators/generated_attribute.rb` `field_type`), and `number_field` emits `type="number"`. The first-render vs re-render difference suggests the form builder's type inference depends on a loaded schema/value.

## Acceptance criteria

- [ ] Generated `_form.html.tse` uses the Rails `field_type` per attribute
- [ ] First render and re-render produce the same input types
- [ ] A generator test asserts `number_field` / `check_box` for integer/decimal/boolean attributes
