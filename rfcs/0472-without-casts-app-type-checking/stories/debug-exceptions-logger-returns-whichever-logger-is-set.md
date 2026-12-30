---
title: "DebugExceptions#logger returns whichever logger is set"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#12081
claim: "2026-12-30T18:18:56Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

`DebugExceptions#logger` returns whichever logger is set, a `BroadcastLogger` included (`actionpack/lib/action_dispatch/middleware/debug_exceptions.rb:192-194`):

```ruby
def logger(request)
  request.logger || ActionView::Base.logger || stderr_logger
end
```

`packages/actionpack/lib/action-dispatch/middleware/debug-exceptions.ts:164` declares the return as `Logger | null`, and `logArray` (`:148`, Rails `debug_exceptions.rb:178-188`) takes a `Logger`. trails#12060 typed `ActionView.Base.logger` as `Logger | BroadcastLogger | null`, so `(Base.logger as ActiveSupportLogger | null)` at `:167` now hides a `BroadcastLogger` the method really returns.

## Acceptance criteria

- `logger()` returns, and `logArray`'s `logger` parameter takes, `Logger | BroadcastLogger` as well as what they take now, as `availableLogger` in `host-authorization.ts:212` does.
- The cast on `Base.logger` at `:167` is gone, and no new cast replaces it.
- `pnpm typecheck` and the existing debug-exceptions tests pass.
