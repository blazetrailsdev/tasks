---
title: "delete-the-casts-the-other-example-apps-no-longer-need"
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

On trails `4d5051343c`, the `.ts` files of the other example apps have 27 lines with `as any`, `as never` or `as unknown as`, outside tests:

- `examples/electron-writebook`: 23 (`app/` 18, `lib/` 3, `electron/` 1, `config/` 1)
- `examples/devise-gallery`: 4 (`app/` 3, `config/` 1)

`examples/react-native-notes/lib` has 2 more. The declarations many of these worked around were fixed by stories of this RFC that are done, such as `relation-type-hides-model-class-methods`. Whether the casts are still needed has not been compiled.

## Approach

Delete each cast and run the type check. Keep the deletion where it compiles. Where it does not, fix the app's own type, or file a story for the trails declaration and restore the cast. Casts that read the app's own settings from `config` belong to `an-app-declares-the-types-of-its-own-config-settings`; leave them.

## Acceptance criteria

- Every cast listed above has been deleted and compiled once. The PR body gives the count before and after for each app.
- Each cast that stays is listed in the PR body with its compile error and either a story id or the reason no type can describe it.
- No cast is replaced by `any`, by a wider type or by `@ts-expect-error`.
- `pnpm examples:typecheck` and the tests of each changed app pass.
