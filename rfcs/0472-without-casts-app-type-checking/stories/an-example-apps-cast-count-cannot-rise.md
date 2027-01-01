---
title: "an-example-apps-cast-count-cannot-rise"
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

The cast gate does not read the example apps. `blazetrails/no-double-cast` is enabled for `packages/*/lib/**/*.ts` only (`eslint.config.mjs:1388-1389` at trails `4d5051343c`), and `pnpm parity:lint:counts` (`packages/parity/lib/eslint-count.ts`) counts what that rule reports. A change that makes a declaration worse can therefore add a cast to an app and stay green, which hides the fault this RFC exists to remove.

On that commit the example apps have about 110 lines with a cast outside tests and nested packages, 81 of them in `examples/chat`.

## Converged shape

The existing rule and count gate cover the example apps' own code: `app/`, `config/`, `lib/` and `electron/`. Tests are left out, because most of their casts are partial mocks. The count compares with the base ref, as it does for packages, so there is no list to keep and this does not wait for the stories that delete casts.

## Acceptance criteria

- `pnpm parity:lint:counts` fails when a change adds `as unknown as` or a cast to `never` to a file in those directories of any app under `examples/`, and passes when the count is the same or lower.
- An added `as any` fails too, through `@typescript-eslint/no-explicit-any` or the rule that already covers that app.
- The gate's own tests cover a file under `examples/`, and a test file there that is not counted.
- CI's lint job runs the gate when only `examples/` changed.
- `docs/parity-gates.md` says that the count covers the example apps.
