---
title: "rbModToS accepts what it handles, and a member that returns is not typed never"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["ruby-compat", "oauth2", "i18n", "actioncable"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

**`rbModToS` rejects values its own body handles.** `packages/ruby-compat/lib/object.ts:522` takes `abstract new (...args: never) => unknown`, but its first branch is `if (typeof klass !== "function")`, for a module object. A class typed as an interface, `Function` or `object` is rejected too. 21 casts exist only for this, 16 of them in shipped code: for example `packages/omniauth/lib/strategy.ts:130` and `:377`, `packages/ruby-compat/lib/object.ts:152`, `packages/ruby-compat/lib/variable.ts:313`, `packages/thor/lib/invocation.ts:87`, `packages/actionpack/lib/action-dispatch/middleware/stack.ts:61` and `:63`. List them with `git grep -n "rbModToS(.* as never"`; some span lines.

**Four members are declared to return `never` and do return.** TypeScript treats the code after such a call as unreachable. In a small test, a missing `return` in the calling function was not reported.

- `packages/oauth2/lib/connection.ts:111`: `delete(key: string): never` returns the value or `null`. It overrides a method that returns something else, which is why it was written this way.
- `packages/i18n/lib/gettext.ts:20`: `pluralKeys(...args): never` returns a table or a list. The interface above it has the right overloads.
- `packages/actioncable/lib/connection/test-case.ts:89` and `:97`: `TestRequest`'s `session` and `cookieJar` return the stored value, so a test that reads one gets `never`.

## Acceptance criteria

- `rbModToS` accepts what its body handles, and every `as never` at a call of it is gone.
- The four members declare what they return. If a TypeScript override rule makes one impossible, the reason is in the PR and callers get a usable type.
- `packages/ruby-compat/lib/object.ts` keeps its `@nativeForm` and receipt tags.
- Types only: no run-time change, and no `any` added.
