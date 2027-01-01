---
title: "delete-the-casts-the-chat-app-no-longer-needs"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12155
claim: "2027-01-01T03:21:55Z"
assignee: "an-app-declares-the-types-of-its-own-config-settings"
blocked-by: null
closed-reason: null
---

## Context

On trails `4d5051343c`, `examples/chat` has 81 lines with `as any`, `as never` or `as unknown as` in the `.ts` files of `app/` (70), `config/` (7) and `lib/` (4).

Many call a model's class method or scope on a relation:

- `examples/chat/app/controllers/messages-controller.ts:56,92,103,138`
- `examples/chat/app/controllers/rooms/directs-controller.ts:52`
- `examples/chat/app/controllers/concerns/tracked-room-visit.ts:30`
- `examples/chat/app/controllers/searches-controller.ts:22,28`
- `examples/chat/app/controllers/sessions/transfers-controller.ts:15`

`relation-type-hides-model-class-methods` is done, so a relation's type should have those methods now. Some of these casts may be left over from before it. That has not been compiled.

## Approach

Delete each cast and run the type check. Keep the deletion where it compiles. Where it does not, either the app's own type is wrong (fix it here) or a trails declaration is (file a story that names the call and the error, and restore the cast). Casts that read the app's own settings from `config` belong to `an-app-declares-the-types-of-its-own-config-settings`; leave them.

## Acceptance criteria

- Every cast in `app/`, `config/` and `lib/` of `examples/chat` has been deleted and compiled once. The PR body gives the count before and after.
- Each cast that stays is listed in the PR body with its compile error and either a story id or the reason no type can describe it.
- No cast is replaced by `any`, by a wider type, by `@ts-expect-error` or by a hand-written interface that repeats a model's methods. Interfaces that existed only for a deleted cast are deleted too.
- `pnpm examples:typecheck` and the chat app's tests pass.
