---
title: "time-zone-compare-to-reads-a-tzinfo-timezone-utc-offset"
status: draft
updated: 2026-12-22
rfc: "0299-activesupport"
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

Rails' `TimeZone#<=>` compares with anything that answers `utc_offset`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/values/time_zone.rb:340-345`):

```ruby
def <=>(zone)
  return unless zone.respond_to? :utc_offset
  result = (utc_offset <=> zone.utc_offset)
  result = (name <=> zone.name) if result == 0
  result
end
```

`TZInfo::Timezone#utc_offset` is an alias of `observed_utc_offset`
(`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb`), so `zone <=> tzinfo_timezone`
compares in Ruby. `compareTo` in `packages/activesupport/lib/values/time-zone.ts:383`
requires `typeof zone.utcOffset === "number"`. trails#11717 ports `utcOffset` on
`Timezone` as a method (it takes an optional `time`), while `TimeZone#utcOffset` is
a getter, so `compareTo` answers `undefined` for a tzinfo `Timezone`. It also
answers `undefined` rather than `null` for Ruby's `nil`. Found in review of
trails#11717, which was at its LOC ceiling.

## Acceptance criteria

- [ ] `compareTo` follows Rails' body: it guards on `utcOffset` being answered,
      as a getter or a method, and compares offsets and then names.
- [ ] Comparing a `TimeZone` with a `TZInfo::Timezone` answers -1, 0 or 1, with a test.
- [ ] An argument with no `utcOffset` answers `null`.
