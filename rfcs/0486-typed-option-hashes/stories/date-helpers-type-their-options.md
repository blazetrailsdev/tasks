---
title: "The date and time select helpers name their options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: view-helpers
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

`packages/actionview/lib/helpers/date-helper.ts:162` has `type Opts = Record<string, unknown>`. Twelve helpers take two of them: `dateSelect`, `timeSelect`, `datetimeSelect`, and `selectDatetime`, `selectDate`, `selectTime`, `selectSecond`, `selectMinute`, `selectHour`, `selectDay`, `selectMonth`, `selectYear`. So do three `FormBuilder` methods. `htmlOptions` is an attribute hash. `options` is read and dropped.

`DateTimeSelector` in `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/date_helper.rb` reads about 40 keys, among them `order`, `prompt`, `include_blank`, `start_year`, `end_year`, `max_years_allowed`, `discard_day` and its siblings, `use_short_month`, `use_month_names`, `add_month_numbers`, `minute_step`, `ampm`, `include_seconds`, `with_css_classes`, `date_separator`, `field_name`, `prefix`, `index`, `default` and `selected`.

`DistanceOfTimeOptions` in the same file is typed already.

## Acceptance criteria

- One named type holds the keys `DateTimeSelector` reads, and the twelve helpers and three builder methods share it. The PR lists each key with its line in `date_helper.rb`.
- The type is open or closed as RFC question 1 settles it. If closed, a misspelled key such as `startYeer` is rejected in the type test.
- `prompt` takes `true`, text, or a hash with a prompt for each part. `withCssClasses` takes a flag or a hash with a class for each part. `useMonthNames` takes a list.
- A new `packages/actionview/dx-tests/date-options.test-d.ts` covers `dateSelect` with `order` and `startYear`, and `startYear: "x"` rejected.
- No run-time change.
