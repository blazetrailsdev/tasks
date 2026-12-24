---
title: "actionview: accept a date.order of Symbols, as Rails' YAML locale files write it"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-setup
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11816
claim: "2026-12-24T19:22:20Z"
assignee: "date-order-accepts-symbols-from-yaml"
blocked-by: null
---

## Context

RFC § Design 3. An app can keep its translations in `config/locales/*.yml`. Rails' own
`en.yml`, and 120 of rails-i18n's 123 locale files, write the date order as Symbols:

```yaml
fr:
  date:
    order:
      - :day
      - :month
      - :year
```

trails reads those as `":day"`, `":month"` and `":year"`. `translatedDateOrder`
(`packages/actionview/lib/helpers/date-helper.ts:592-610`) maps each with `String(o)` and
allows only `"year"`, `"month"` and `"day"`. Rails maps with `to_sym`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/date_helper.rb:1013-1024`).

`DateTimeSelector#select_date` over the same `.yml` file, in Rails 8.1.4.1 and in trails:

| `date.order`              | Rails            | trails             |
| ------------------------- | ---------------- | ------------------ |
| `:day`, `:month`, `:year` | day, month, year | raises (see below) |
| `day`, `month`, `year`    | day, month, year | day, month, year   |
| `:day`, `:mois`, `:year`  | raises           | raises             |

trails' error is "date.order only accepts :year, :month and :day", for a list that holds
exactly those. An app that copies a Rails locale file cannot render `dateSelect` in it.

trails-i18n's own modules avoid this, because the generator writes the bare names.

## Acceptance criteria

- [ ] `translatedDateOrder` accepts each name with or without the leading colon and returns
      the bare names its callers use (`date-helper.ts:356`, `:382`).
- [ ] Any other name still raises the same error.
- [ ] A test loads a `.yml` locale through `I18n.setLoadPath` and checks the order of the
      selects for the three rows above. The first row fails without the change.
