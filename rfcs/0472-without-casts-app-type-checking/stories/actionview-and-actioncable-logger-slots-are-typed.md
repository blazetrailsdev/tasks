---
title: "ActionView::Base.logger and Action Cable's config.logger are typed, not unknown"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12060
claim: "2026-12-30T03:45:51Z"
assignee: "actionview-and-actioncable-logger-slots-are-typed"
blocked-by: null
closed-reason: null
---

## Context

trails#12023 typed the logger slots Rails fills from `Rails.logger` as `Logger | BroadcastLogger`. Two are still `unknown`, so every read casts, and an app that reads them must too:

- `packages/actionview/lib/base.ts:109,111`: `ActionView::Base.logger`, static and instance (`class_attribute :logger`, actionview/lib/action_view/base.rb:183; filled at actionview/lib/action_view/railtie.rb:93-95)
- `packages/actioncable/lib/server/configuration.ts:25`: `ActionCable::Server::Configuration#logger` (`attr_accessor :logger`, actioncable/lib/action_cable/server/configuration.rb:15; filled at actioncable/lib/action_cable/engine.rb:25-27)

The casts this forces:

- `packages/actionview/lib/digestor.ts:58` and `log-subscriber.ts:21`
- `packages/actionpack/lib/action-dispatch/middleware/debug-view.ts:72` and `middleware/host-authorization.ts` (`availableLogger`)
- `packages/actioncable/lib/server/base.ts:52` and `server/worker.ts:135`

`digestor.ts:19`, `server/base.ts:28` and `server/worker.ts:22` also each declare a private one-method `Logger` type to cast to.

## Converged shape

Both slots are typed `Logger | BroadcastLogger | null`, as `ActiveRecord.Base.logger` is, and the readers return the slot's value with no cast, as the Ruby does: `ActionView::Base.logger || NullLogger` (actionview/lib/action_view/digestor.rb:38-40) and `delegate :logger, to: :config` (actioncable/lib/action_cable/server/base.rb:27-28).

## Acceptance criteria

- `ActionView.Base.logger` and Action Cable's `config.logger` are typed `Logger | BroadcastLogger | null`.
- No `as Logger` cast is left at the sites above, and the private `Logger` types there are gone.
- `pnpm typecheck` and `pnpm examples:typecheck` are clean.
