---
title: "Port SolidErrors::Occurrence (context attribute, parsed_backtrace, events)"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-error-model", "solid-errors-backtrace"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §5. `vendor/solid_errors/v0.9.1/app/models/solid_errors/occurrence.rb`,
less two callbacks that land with their collaborators: `send_email` (`:11`,
`:37-40`) in `solid-errors-error-mailer`, and `clear_resolved_errors` (`:13`,
`:42-61`) in `solid-errors-occurrence-clears-resolved-errors`.

- `:3` — `belongs_to :error, class_name: "SolidErrors::Error"`.
- `:6` — `attribute :context, :json`, with the comment that an adapter
  reporting the json column as text (MariaDB) would otherwise store
  `Hash#inspect`.
- `:9` — `attr_accessor :opens_error`, `:created` or `:reopened`, set by the
  subscriber and not persisted.
- `:12` — `after_create_commit :publish_events`.
- `:19-23` — `parsed_backtrace`, memoised with `defined? @parsed_backtrace`
  (a `nil` result is still a memo).
- `:27-29` — private `parse_backtrace`.
- `:31-35` — private `publish_events`: `"error_#{opens_error}.solid_errors"`
  when `opens_error` is set, then `"occurrence_created.solid_errors"`, both
  with `{error:, occurrence:}`.

Test covered here: `vendor/solid_errors/v0.9.1/test/models/solid_errors/occurrence_test.rb:42-52`
is the json-as-text case but reports through `Rails.error`, so it lands with
the rest of that file in `solid-errors-occurrence-clears-resolved-errors`.

## Acceptance criteria

- [ ] `Occurrence` extends `Record`, is seated as `SolidErrors.Occurrence`,
      and declares `belongsTo("error", { className: "SolidErrors::Error" })`.
- [ ] `attribute("context", "json")` is declared, and a `.trails.test.ts`
      proves the round trip on a `text` column: write `{ user_id: 1 }`, reload,
      read back an object with the string key `"user_id"`.
- [ ] `opensError` is a plain non-persisted accessor. `Occurrence.create`
      with `opensError` in its attributes assigns it, as Ruby's mass
      assignment calls the writer.
- [ ] `parsed_backtrace` memoises with an own-property check, so a second
      call does not re-parse, and `backtrace` of `nil` gives a `Backtrace`
      with no lines.
- [ ] The three `after_create_commit` declarations keep the gem's order when
      all three exist: `send_email`, `publish_events`,
      `clear_resolved_errors`. This story declares `publish_events` only; the
      two later stories insert theirs at the gem's positions, and the PR body
      notes that commit callbacks run in reverse declaration order in Rails
      and whether trails matches.
- [ ] `publish_events` and `parse_backtrace` are `@internal`. The event name
      interpolates `opens_error`, so the two names are
      `"error_created.solid_errors"` and `"error_reopened.solid_errors"`.
- [ ] `test/occurrence.trails.test.ts` covers the events for `created`,
      `reopened` and unset, the memo, and the json round trip.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/occurrence.trails.test.ts
pnpm parity:changed
```
