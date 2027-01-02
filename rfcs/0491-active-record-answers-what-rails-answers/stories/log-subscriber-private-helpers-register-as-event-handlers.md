---
title: "LogSubscriber's private helpers are not event handlers"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: application-surface
packages: ["activerecord", "activesupport"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12213
claim: "2027-01-02T11:31:55Z"
assignee: "class-eqq-hand-rolled-as-fragile-source-regex"
blocked-by: null
closed-reason: null
---

## Context

`ActiveRecord::LogSubscriber` declares `type_casted_binds`, `render_bind`, `colorize_payload_name`, `sql_color` and its other helpers under `private` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/log_subscriber.rb:60-`), so `attach_to` never subscribes them.

`Subscriber.fetchPublicMethods` (`packages/activesupport/lib/subscriber.ts:124-142`) skips only `_`-prefixed names. `packages/activerecord/lib/log-subscriber.ts` spells the helpers `typeCastedBinds`, `renderBind`, `colorizePayloadName`, `sqlColor`, `filter`, `logQuerySource` and `querySourceLocation`, so each one is registered as an event handler: a `filter.active_record` notification would call `filter(event)`.

trails#11525 fixed the same leak in `structured-event-subscriber.ts` with the `_` spelling and `@internal`, as `packages/actionpack/lib/action-controller/structured-event-subscriber.ts` does with `_fragmentCache`.

## Acceptance criteria

- [ ] Every method Rails declares private in `log_subscriber.rb` is spelled `_name` with `@internal` in `log-subscriber.ts`.
- [ ] A trails test asserts the subscriber's event methods are only Rails' public ones, and fails on the old code.
- [ ] Other `Subscriber` subclasses in the repo are checked for the same leak and converged.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`fetchPublicMethods` answers seven helpers beside the two events, `sql` and `strict_loading_violation`.
