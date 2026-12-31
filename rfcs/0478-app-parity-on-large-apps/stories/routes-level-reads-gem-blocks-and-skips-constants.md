---
title: "The routes level reads devise blocks and does not count constants as routes"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: trails#12114
claim: "2026-12-31T12:59:46Z"
assignee: "app-parity-reads-rake-tasks"
blocked-by: null
closed-reason: null
---

## Context

In `config/routes.rb`:

```ruby
ID = /\d+/
def admin(name) = get(name)

if ENV["ADMIN"]
  get "a", to: "a#show"
  get "b", to: "b#show"
end

devise_scope(:user) do
  get "login", to: "sessions#new"
  get "logout", to: "sessions#destroy"
end
```

The level reports four items it cannot read, and none of the routes. `replay`
(`packages/app-parity/lib/routes.ts:153`) adds an item for any statement that is not a
call, so the constant and the `def` are missing routes that no port can ever match. The
`if` and the `devise_scope` are one item each, however many routes they hold. `replayCall`
(`:202`) throws for every call it does not know, although the extractor has already parsed
the block.

## Acceptance criteria

- [ ] A constant, a `def` and a `require` are not items.
- [ ] The block of `devise_scope`, `authenticate`, `authenticated` and `unauthenticated`
      is replayed, so its routes count.
- [ ] Any other block or conditional stays one unread item, and says how many routing
      calls it holds: `if ENV["ADMIN"]: not read, 2 routing calls inside`.
- [ ] The level's line shows the number of routing calls that were not read.
- [ ] A test covers each case above.
