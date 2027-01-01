---
title: "The form tag helpers name their options"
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

24 option parameters in `packages/actionview/lib/helpers/form-tag-helper.ts` are `Record<string, unknown>`: `formTag`, `selectTag`, `labelTag`, `buttonTag`, `submitTag`, `imageSubmitTag`, `fieldSetTag`, `textareaTag`, `hiddenFieldTag`, `fileFieldTag`, `passwordFieldTag` and the typed inputs. All are attribute hashes.

Keys Rails reads, from `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_tag_helper.rb`:

- `form_tag`: `multipart`, `method`, `remote`, `authenticity_token`, `enforce_utf8`;
- `select_tag`: `include_blank`, `prompt`, `multiple`;
- `textarea_tag`: `size` as `"10x5"`, `escape`; `image_submit_tag`: `skip_pipeline`;
- `number_field_tag`, `range_field_tag`: `in`, `within`; `file_field_tag`: `direct_upload`.

The comments on `time_field_tag` and `datetime_field_tag` also list `include_seconds`, but their bodies never read it, so it is not named here.

`FormBuilder#submit` and `#button` (`packages/actionview/lib/helpers/form-helper.ts:901,912`) pass their hash to `submitTag` and `buttonTag`.

## Acceptance criteria

- Each of the 24, and the two `FormBuilder` methods, takes `HtmlAttributes`, with the keys above where Rails reads them. The types from `form-field-helpers-type-their-options` are reused where the keys are the same.
- `authenticityToken` accepts text, `true`, `false` and `null`, which are the cases `html_options_for_form` tells apart.
- `packages/actionview/dx-tests/form-options.test-d.ts` covers `formTag` and `selectTag`, with a wrong value rejected for each.
- No run-time change.
