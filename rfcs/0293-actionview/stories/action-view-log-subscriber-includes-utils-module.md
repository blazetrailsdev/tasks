---
title: "Action View LogSubscriber and Start include Utils instead of copying its functions"
status: draft
updated: 2027-01-02
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `ActionView::LogSubscriber` defines `module Utils` with a public `logger` and the private `from_rails_root` and `rails_root`, and both the subscriber and its nested `Start` class `include Utils` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/log_subscriber.rb:54-74`).

`packages/actionview/lib/log-subscriber.ts` has no `Utils`. It exports `logger`, `fromTrailsRoot` and `trailsRoot` as free functions (`:20-35`) and copies them onto every instance as fields, in `Start` (`:42-46`) and in `LogSubscriber` (`:77-83`). The private helpers stay out of the subscribed events only because an instance field is not on the prototype.

trails#12213 converged the same shape in `packages/actionview/lib/structured-event-subscriber.ts`: `Utils` is a class module, both classes call `include(this, Utils)`, and the private helpers are `_fromTrailsRoot` and `_trailsRoot`.

`VIEWS_PATTERN` also differs: Ruby's `^` matches at every line start, and the port's regex (`:12`) has no `m` flag. The structured subscriber's has it, and holds the pattern as a static of the class, as Rails does.

## Acceptance criteria

- `log-subscriber.ts` has a `Utils` class module holding `logger`, `_fromTrailsRoot` and `_trailsRoot`, and `LogSubscriber` and `Start` both `include` it.
- The exported free functions, `UtilsHost` and the instance fields are gone.
- `VIEWS_PATTERN` is a static of `LogSubscriber` with the `m` flag.
- A trails test checks that the public methods `LogSubscriber` subscribes are only Rails' events, and `logger` is handled as Rails handles it.
- `parity:api:naming-shape` and `parity:api:extra:gate` pass with no new baseline row.
