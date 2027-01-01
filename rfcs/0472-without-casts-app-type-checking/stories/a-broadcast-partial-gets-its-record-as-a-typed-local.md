---
title: "a-broadcast-partial-gets-its-record-as-a-typed-local"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

A model's broadcast renders its partial with the record as a local under the model's element name (`vendor/turbo-rails/v2.0.23/app/models/concerns/turbo/broadcastable.rb:519-521`). `build-views` (`packages/trails-tsc/lib/build-views.ts:835-935`) types a partial's locals from the calls that name it, and does not know that default: once `membership.broadcastPrependTo(user, "rooms", { target, partial: "users/sidebars/rooms/direct" })` is typed, the partial's `membership` is read as possibly missing.

`examples/chat/app/controllers/rooms/directs-controller.ts:37` therefore casts `membership as unknown as { broadcastPrependTo(...args: unknown[]): Promise<void> }`. Without the cast, `app/views/users/sidebars/rooms/_direct.html.tse` fails at lines 2, 3 and 7: TS18048 "'membership' is possibly 'undefined'".

## Acceptance criteria

- [ ] A partial named in a model's `broadcast*To` or `broadcast*` call gets the record, typed as the model, as the local named by the model's element, with a case in the `build-views` tests. A `locals` entry of the same name wins, as in `reverse_merge`.
- [ ] The cast is gone from `directs-controller.ts`, and `pnpm examples:typecheck` passes.
