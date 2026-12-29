---
title: "I18n interpolation keeps a leading colon in a String value"
status: in-progress
updated: 2026-12-28
rfc: "0316-i18n"
cluster: null
packages: ["i18n", "activemodel"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12000
claim: "2026-12-28T23:07:56Z"
assignee: "i18n-interpolation-keeps-a-leading-colon-in-data"
blocked-by: null
closed-reason: null
---

## Context

`interpolateHash` (`packages/i18n/lib/interpolate/ruby.ts:49`) renders a value with ruby-compat's `toS`, which drops a leading colon. Ruby substitutes the value itself (`vendor/i18n/v1.14.8/lib/i18n/interpolate/ruby.rb:40-46`), whose `to_s` keeps a String as it is and answers a Symbol's name. A trails Symbol is a colon-prefixed string, so data that starts with a colon loses it:

- `I18n.t(key, { name: ":)" })` renders `)`.
- `%{value}` in a validation message is the record's raw attribute (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/error.rb:65,70`), so an attribute of `":memory:"` is reported as `memory:`.

trails#11416 tried `rbObjAsString` here and put `toS` back, because two tests in `packages/activemodel/test/error.test.ts` pass a Symbol through: "message handles lambda in messages and option values, and i18n interpolation" and "message uses current locale". Their `Person.humanAttributeName` returns the attribute it was given (`":name"`), as Rails' test class does, so `%{attribute}` receives a Symbol. `ActiveModel::Translation#human_attribute_name` itself always answers a String.

The interpolator cannot tell the two apart, so the Symbol has to be resolved where it is known to be one.

## Converged shape

`interpolateHash` renders with `rbObjAsString`, as `interpolate/ruby.rb:46` does for a String, and a caller that holds a Symbol passes its name. For `%{attribute}` that is the `attribute:` option built in `packages/activemodel/lib/error.ts` from `error.rb:69`; `value:` stays untouched.

## Acceptance criteria

- [ ] `I18n.t` with an interpolation value of `":)"` renders `:)`, pinned by a trails test.
- [ ] A validation message using `%{value}` renders an attribute of `":memory:"` in full, pinned by a trails test.
- [ ] The two `error.test.ts` tests named above pass with their names and assertions unchanged.
- [ ] Every trails caller that interpolates a Symbol is found and passes its name.
