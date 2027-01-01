---
title: "Form field helpers name their options, and HtmlAttributes is the shared open type"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: form-helper-pilot
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12159
claim: "2027-01-01T11:21:35Z"
assignee: "form-field-helpers-type-their-options"
blocked-by: null
closed-reason: null
---

## Context

This is the first pilot story. The field helpers in `packages/actionview/lib/helpers/form-helper.ts` (`textField`, `passwordField`, `hiddenField`, `fileField`, `textarea`, `checkbox`, `radioButton`, `colorField`, `searchField`, `telephoneField`, `dateField`, `timeField`, `datetimeField`, `monthField`, `weekField`, `urlField`, `emailField`, `numberField`, `rangeField`) take `options: Record<string, unknown>`, as does `label`. So do the `FormBuilder` methods with those names. Most of the builder's are declared once, through the `FieldHelper` alias (`form-helper.ts:551`).

Every key Rails does not read becomes an HTML attribute, so these are attribute hashes in the RFC's terms. The keys Rails reads, from `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tags/`:

- every field: `object`, `skip_default_ids`, `allow_method_names_outside_object`, `index`, `namespace` (`base.rb`), plus `name`, `id`, `value` and `multiple`, which are attributes too;
- `placeholder`, where `true` means the translated text (`placeholderable.rb`);
- checkbox and file field: `include_hidden`; file field: `accept` as a list, and `direct_upload` (`file_field.rb`, `form_tag_helper.rb`);
- number and range: `in` and `within`, a Range (`number_field.rb`);
- time and datetime: `include_seconds` (`time_field.rb`, `datetime_local_field.rb`).

A prototype of these types compiled with no change to a method body and no change to `examples/chat`.

A second fault sits in the same declaration. `FormBuilder` declares `textField` as a property, so a subclass that overrides it as a method gets TS2425 (ran). Overriding `hiddenField`, which is a method, works. Overriding a field helper is the usual reason to subclass `FormBuilder`.

## Acceptance criteria

- `packages/actionview/lib/helpers/tag-helper.ts` exports `HtmlAttributes`: attribute names for completion, with `data` and `aria`, open to any other key. The names come from `BOOLEAN_ATTRIBUTES` in `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tag_helper.rb` and the list in `vendor/loofah/v2.25.3/lib/loofah/html5/safelist.rb`, in HTML's spelling.
- Each helper above and its `FormBuilder` method takes a named option type built on `HtmlAttributes`. The types are `type` aliases and are exported from the package.
- The generated `FormBuilder` field methods are declared as methods, so a subclass can override `textField`. An `interface` merged with the class does this (compiled in a small example).
- A new `packages/actionview/dx-tests/form-options.test-d.ts` shows, against the built declarations: a call with a Rails key, `data-*` and `hx-get`; `skipDefaultIds: "no"` rejected; a `FormBuilder` subclass that overrides `textField`; and a variable typed `Record<string, unknown>` still accepted.
- The PR body gives the CPU time of `trails-tsc` on `examples/chat` before and after, at least three runs each, alternating.
- No run-time change, and `pnpm parity:lint:counts` shows no new cast.
