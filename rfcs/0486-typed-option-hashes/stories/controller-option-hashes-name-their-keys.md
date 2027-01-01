---
title: "head, expiresIn, forgery protection and wrapParameters name their options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: other-packages
packages: ["actionpack"]
deps: ["form-field-helpers-type-their-options", "open-option-hash-count-cannot-rise"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

These controller methods in `packages/actionpack/lib/action-controller/metal/` take `Record<string, unknown>`. Keys are from `vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/`:

| Method                                                     | Keys Ruby reads                                                                                                        | Other keys                 |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `head` (`head.ts:29`)                                      | `location`, `content_type`                                                                                             | become response headers    |
| `expiresIn` (`conditional-get.ts:93`)                      | `public`, `must_revalidate`, `stale_while_revalidate`, `stale_if_error`, `immutable`; `private` is removed and ignored | become cache directives    |
| `protectFromForgery` (`request-forgery-protection.ts:326`) | `with`, `store`, `prepend`                                                                                             | go to `before_action`      |
| `skipForgeryProtection` (same, `:350`)                     | `raise`                                                                                                                | go to `skip_before_action` |
| `wrapParameters` (`params-wrapper.ts:196`)                 | `name`, `format`, `include`, `exclude`                                                                                 | are dropped                |

`assertRouting`, `assertGenerates` and `assertRecognizes` (`action-dispatch/testing/assertions/routing.ts`) take the route's own parameters, so their hashes are data.

## Acceptance criteria

- `head` and `expiresIn` name their keys and stay open. `expiresIn`'s durations accept what `seconds` accepts. It names `private` too, since Ruby reads the key. Passing it has no effect.
- `protectFromForgery` and `skipForgeryProtection` reuse `CallbackOptions` (`abstract-controller/callbacks.ts:26`) and add their own keys. `with` and `store` take the types the method body casts to today, and those casts go.
- `wrapParameters` names its four keys, open or closed as RFC question 1 settles it. Its first argument takes what Ruby's `case` tells apart: an options hash, `false`, a name, or a model class.
- The routing assertions carry `@openOptions <parameter> PERMANENT`.
- A new `packages/actionpack/dx-tests/option-hashes.test-d.ts` covers each method: a valid call, and a wrong value rejected.
- No run-time change.
