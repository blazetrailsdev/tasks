---
title: "YAMLTree#accept finds a DateTime by class name because DateTime does not extend rbCDateTime"
status: draft
updated: 2026-12-07
rfc: "0308-date"
cluster: null
packages: ["date", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/date`'s `DateTime` does not descend from ruby-compat's `rbCDateTime`
(`packages/ruby-compat/lib/object.ts:395`, `rbDefineClass("DateTime", rbCDate)`). `Date` extends
`rbCDate` (`packages/date/lib/date.ts:4485`) and `Time` extends `rbCTime`
(`packages/date/lib/time.ts:574`), but `DateTime` extends a local `DateWithoutParseStatics`
(`packages/date/lib/date.ts:5845`). In MRI `cDateTime = rb_define_class("DateTime", cDate)`
(`vendor/ruby/v3.3.11/ext/date/date_core.c:9984`).

`Psych::Visitors::YAMLTree#accept` (`packages/ruby-compat/lib/psych/visitors/yaml-tree.ts:179-186`)
therefore walks the target's class chain and compares `rbModName(k) === "DateTime"`.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `rbObjIsKindOf(dateTime, rbCDateTime)` is true (trails#8853, `packages/date/test/date.trails.test.ts:1923,1940`).
- The `registeredConstant("DateTime")` read is gone (trails#9723).
- `DateTime.civil(2016, 1, 1, 10, 0, 0, 0) instanceof rbCDateTime` is still false, and so is `DateTime.prototype instanceof rbCDateTime`.

## Acceptance criteria

- [ ] `DateTime.prototype instanceof rbCDateTime` is true, with `DateTime` still a `Date`; or `YAMLTree#accept` asks `rbObjIsKindOf(target, rbCDateTime)`, which already answers.
- [ ] `YAMLTree#accept` no longer compares class names in a loop.
- [ ] The `packages/activesupport/test/yaml.trails.test.ts` case that dumps a DateTime under `!ruby/object:DateTime` stays green.
