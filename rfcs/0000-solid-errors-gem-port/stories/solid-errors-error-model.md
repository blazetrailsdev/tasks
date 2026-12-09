---
title: "Port SolidErrors::Error (constants, scopes, status readers, error_resolved event)"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-record-and-errors-schema"]
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §5. `vendor/solid_errors/v0.9.1/app/models/solid_errors/error.rb:1-57`
and `:94-99`. `to_markdown` (`:59-92`) lands in
`solid-errors-error-to-markdown`.

- `:3` — `self.table_name = "solid_errors"`.
- `:5-22` — `SEVERITY_TO_EMOJI`, `SEVERITY_TO_BADGE_CLASSES`,
  `STATUS_TO_EMOJI`, `STATUS_TO_BADGE_CLASSES`, keyed by Symbol.
- `:24` — `has_many :occurrences, class_name: "SolidErrors::Occurrence",
dependent: :destroy`.
- `:26-28` — presence validations on `exception_class`, `message`,
  `severity`.
- `:30-31` — scopes `resolved` (`where.not(resolved_at: nil)`) and
  `unresolved`.
- `:33` — `after_update_commit :publish_resolved, if: -> {
saved_change_to_resolved_at? && resolved? }`.
- `:35-57` — `severity_emoji`, `severity_badge_classes`, `status`,
  `status_emoji`, `status_badge_classes`, `resolved?`.
- `:96-98` — private `publish_resolved`, which instruments
  `"error_resolved.solid_errors"` with `error: self`.

The tests that cover this file run through the subscriber and land later:
`notifications_test.rb:30-47` (resolved events) and the controller tests.

## Acceptance criteria

- [ ] `Error` extends `Record`, sets its table name, and is seated as
      `SolidErrors.Error`. The four constants are plain objects keyed by the
      Symbol's name.
- [ ] `hasMany("occurrences", { className: "SolidErrors::Occurrence",
dependent: "destroy" })` resolves once `Occurrence` exists; until
      `solid-errors-occurrence-model` lands the association is declared and
      untested here.
- [ ] `severity_emoji` and `severity_badge_classes` index by
      `severity.to_sym`; an unknown severity gives `nil` and
      `"px-2 inline-flex text-sm font-semibold rounded-md "` (trailing space
      kept).
- [ ] `status` answers the Symbol as a bare string, `"resolved"` or
      `"unresolved"`.
- [ ] `isResolved()` is `resolved_at.present?`, and the scope and instance
      method of the same Ruby name do not collide: `Error.resolved` is the
      scope, `error.isResolved()` the predicate.
- [ ] `publish_resolved` is `@internal`, and the callback's condition is
      Ruby's: an update that changes `resolved_at` to a value. Un-resolving
      (to `nil`) and updating another column publish nothing.
- [ ] `test/error.trails.test.ts` covers the readers for each severity and
      status, both scopes, the three validations, and the event's three
      cases, subscribing with `ActiveSupport::Notifications.subscribed`.
- [ ] Columns are declared under their own names, as
      `packages/solid-queue/lib/job.ts:41` declares `queue_name`:
      `declare exception_class: string`, `declare resolved_at`, and so on. A
      column reader is its column's name and is not camelCased.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/error.trails.test.ts
pnpm parity:changed
```
