---
title: "Marshal dumps a Temporal.Instant, a ZonedDateTime and a JS Date"
status: draft
updated: 2026-12-14
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: text-and-serialization
packages: ["ruby-compat", "date"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`MessageVerifier` and `MessageEncryptor` inherit the `marshal` default serializer since trails#11417, as in `vendor/rails/v8.1.4.1/activesupport/lib/active_support/messages/codec.rb:12-13`. A payload holding a `Temporal.Instant`, a `Temporal.ZonedDateTime` or a JS `Date` then raises `TypeError: no _dump_data is defined for class Time` from `Marshal.dump` (`packages/ruby-compat/lib/marshal.ts`); Ruby marshals a Time through `time_mdump` (`vendor/ruby/v3.3.11/time.c:5345`), and the former JSON default accepted it. This reaches verifiers and encryptors built with no serializer, and apps below `load_defaults 7.1`.

The ruby-compat `Time` dump landed with `marshal-userdef-and-time-dump`. `marshal-cannot-dump-a-plain-date-time-or-time-seat` covers `Temporal.PlainDateTime` and puts the `Time` seats out of its scope.

## Acceptance criteria

- `Marshal.dump` of a `Temporal.Instant`, a `Temporal.ZonedDateTime` and a JS `Date` writes the bytes MRI writes for the Time each one seats, and `Marshal.load` answers an equal Time.
- A test round-trips such a value through a `MessageVerifier` built with no serializer.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

A `Temporal.Instant` and a JS `Date` both raise "no \_dump_data is defined for class Time". The `ZonedDateTime` was not run.
