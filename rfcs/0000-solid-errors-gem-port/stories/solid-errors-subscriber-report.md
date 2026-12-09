---
title: "Port SolidErrors::Subscriber#report, the fingerprint and the ignore list"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-sanitizer", "solid-errors-occurrence-model"]
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §2 and §6. `vendor/solid_errors/v0.9.1/lib/solid_errors/subscriber.rb:1-48`
and `:70-80`. `readable_context` and `parameter_filter` (`:50-68`) land in
`solid-errors-subscriber-readable-context`; until then `report` stores the
sanitized context as it is given.

- `:3-22` — `IGNORED_ERRORS`, twenty class names as frozen strings.
- `:24-48` — `report(error, handled:, severity:, context:, source: nil)`:
  return if the class name is ignored; build
  `{exception_class:, message: s(error.message), severity:, source:}`;
  `fingerprint = Digest::SHA256.hexdigest(error_attributes.values.join)`;
  `find_by(fingerprint:)`, and either `update!(resolved_at: nil, updated_at:
Time.now)` (with `opens_error = :reopened` when the record was resolved) or
  `create!` (with `opens_error = :created`); then
  `Occurrence.create(error_id:, backtrace: error.backtrace&.join("\n"),
context:, opens_error:)`.
- `:70-72` — `s(data)`.
- `:74-80` — `ignore_by_class?`, comparing names; an entry of
  `SolidErrors.ignored_errors` may be a class or a string.

The Rails tests for this file (`subscriber_test.rb`) report through
`Rails.error` and need the booted dummy app; they land in
`solid-errors-engine-dummy-app-and-subscriber-tests`. This story tests the
class directly.

## Acceptance criteria

- [ ] `report(error, { handled, severity, context, source = null })` is async
      and awaits its three writes in Rails' order. It does not depend on
      `error-reporter-report-awaits-an-async-subscriber`: the tests here call
      it directly and await it.
- [ ] The exception class name is `rbModName(error.constructor)`, so a ported
      Rails error reads as its Ruby path (`ActiveRecord::RecordNotFound`) and
      matches `IGNORED_ERRORS` unchanged. A test asserts the names of the
      list entries trails has classes for.
- [ ] The fingerprint is SHA-256 over the four values joined with no
      separator, in the hash's order, with `nil` (`source`) joining as the
      empty string. A test pins the digest of one known tuple, computed with
      Ruby 3.3 and recorded in a comment.
- [ ] The existing-record arm keeps Ruby's shape: `opens_error` is set only
      when the record was resolved, and the update always writes
      `resolved_at: nil` and `updated_at`.
- [ ] `error.backtrace&.join("\n")` is `excBacktrace(error)` joined, or
      `null` when the error has no stack.
- [ ] `Occurrence.create` is the non-bang form: an invalid occurrence does
      not raise.
- [ ] `ignore_by_class?` accepts a class (anything responding to `name`) or a
      string, and reads `SolidErrors.ignoredErrors` at call time.
- [ ] `s` is ported under its Rails name; if a one-letter public method trips
      a lint rule, the rule's receipt is used, not a rename.
- [ ] `test/subscriber.trails.test.ts` covers: a new error creates one error
      and one occurrence with `opensError` `"created"`; a repeat adds an
      occurrence and bumps `updated_at`; a repeat of a resolved error clears
      `resolved_at` and is `"reopened"`; the message is sanitized; an ignored
      class writes nothing; an error with no stack stores a `null` backtrace.

## Notes

Two concurrent first reports of one error race `find_by` against `create!`
and the unique index raises for the loser. Rails has the same race; do not
add a retry.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/subscriber.trails.test.ts
pnpm parity:changed
```
