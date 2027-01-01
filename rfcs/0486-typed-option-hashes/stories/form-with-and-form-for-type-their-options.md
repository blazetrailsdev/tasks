---
title: "formWith, formFor and fieldsFor name their options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: form-helper-pilot
packages: ["actionview"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`formWith` names four of its keys (`FormWithOptions`, `packages/actionview/lib/helpers/form-helper.ts:90`) and leaves the rest open. `formFor`, `fieldsFor`, `fields` and `FormBuilder#fieldsFor` name none or one.

Read from `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_helper.rb`:

- `form_with`: `model`, `scope`, `url`, `format`; then `html`, `local`, `skip_enforcing_utf8`, `enforce_utf8`, `id`, `class`, `multipart`, `method`, `data`, `authenticity_token`, `builder`, `namespace`, `index`, `skip_default_ids`, `allow_method_names_outside_object`;
- `form_for` adds `as`, `remote`; `url` and `format` are passed on to `form_with`;
- `fields_for` and `fields` add `child_index` and `include_id`.

Any other key does not reach the `<form>` tag, but it does reach the form builder, and a custom builder can read it. So these types name the keys above and stay open whatever RFC question 1 decides.

## Acceptance criteria

- The five methods have named option types. `html` is an attribute hash that also names the keys `form_tag` reads.
- `builder` accepts a `FormBuilder` subclass, and rejects a class that is not one. A class name given as a string is accepted only if `instantiateBuilder` accepts it.
- `packages/actionview/dx-tests/form-options.test-d.ts` covers a `formWith` call with `model` and `data`, `multipart: "yes"` rejected, and an extra key for a custom builder accepted.
- The 53 `formWith` and 53 `formFor` calls in the repo's `.tse` views compile with no edit, or the PR says which were wrong.
- No run-time change.
