---
title: "activemodel: a Float validated with scale 0 raises in Rails' to_d and is not a number"
status: draft
updated: 2027-01-02
rfc: "0295-activemodel"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parse_float` is `round(raw_value, scale).to_d(precision)` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/validations/numericality.rb:86-88`). With `scale: 0`, `Float#round(0)` is an Integer, and `Integer#to_d` takes no argument (`vendor/ruby/v3.3.11/ext/bigdecimal/lib/bigdecimal/util.rb:23`), so the call raises `ArgumentError: wrong number of arguments (given 1, expected 0)`. `is_number?` rescues it and answers false (`numericality.rb`, `is_number?`), so the value is `:not_a_number`.

trails' `parseFloat` (`packages/activemodel/lib/validations/numericality.ts:270`) passes the rounded value to `new BigDecimal(rbDbl2num(...), precision)`, so `parseAsNumber("1234.4", 3, 0)` is 1230 and the value is a number. Found in the review of trails#12201, which leaves it as it was on main.

## Acceptance criteria

- [ ] `parseAsNumber("1234.4", 3, 0)` raises `ArgumentError` with Ruby's message, and `isNumber` answers false for it.
- [ ] `scale: nil` and a positive `scale` keep their current answers: 1230 for `"1234.0"` at precision 3, and for `"1234.001"` at precision 3, scale 2.
- [ ] A trails test covers both, with values checked against Rails.
- [ ] The story checks what precision and scale Active Record passes for a `decimal` column with scale 0, and a test pins that case as Rails answers it.
