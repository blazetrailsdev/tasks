---
title: "journey-route-takes-via-verb-matchers-for"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11489
claim: "2026-12-16T01:39:56Z"
assignee: "journey-route-takes-via-verb-matchers-for"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 `Journey::Route#initialize` takes `via:` and builds
`@request_method_match = via && VerbMatchers.for(via)`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/journey/route.rb:79-84`,
`VerbMatchers.for` at `:65-73`), and `Mapping#make_route` passes `via: @via`
(`routing/mapper.rb:183-188`); `Mapping#request_method` is removed.

trails' `Route` (`packages/actionpack/lib/action-dispatch/journey/route.ts`)
still takes `requestMethodMatch` (16 call sites), has no `VerbMatchers.for`,
and `Mapping#makeRoute` (`routing/mapper.ts`) still calls the removed
`requestMethod()`. The `routing/mapper.rb` `request_method` row in
`vendor/rails/bump-ledger/pairs/actiondispatch.json` is ledgered against this
story.

## Acceptance criteria

- [ ] `Route` takes `via` and sets its matcher through `VerbMatchers.for`, as `route.rb:84`.
- [ ] `VerbMatchers.for` ported (`route.rb:65-73`).
- [ ] `Mapping#makeRoute` passes `via: this._via`; `requestMethod()` deleted.
- [ ] The `request_method` ledger row is removed.
