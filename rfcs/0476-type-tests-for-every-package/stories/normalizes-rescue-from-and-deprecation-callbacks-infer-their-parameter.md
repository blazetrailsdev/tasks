---
title: "normalizes, rescueFrom and deprecation callbacks type their parameter"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["activemodel", "activesupport", "activerecord", "actionpack"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

Each of these was compiled on trails `b4a4ce85df` and fails with TS2339, "Property … does not exist on type 'never'":

```ts
this.normalizes("email", { with: (email) => email.trim().toLowerCase() });
this.rescueFrom(NotFound, { with: (error) => error.message });
this.rescueFrom(NotFound, function (error) {
  return error.message;
});
new Deprecation().behavior = (message, callstack) => {
  message.length;
  callstack.length;
};
```

- `packages/activemodel/lib/attributes/normalization.ts:13`: `with: (value: never) => unknown`. Rails: `vendor/rails/v8.1.4.1/activemodel/lib/active_model/attributes/normalization.rb:111`; its own docs use the unannotated form.
- `packages/activesupport/lib/rescuable.ts:14`: `ErrorHandler = ((this: never, error: never) => unknown) | string`. Rails: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/rescuable.rb:53`. Controllers, mailers, jobs and channels all take it from here.
- `packages/activesupport/lib/deprecation/behaviors.ts:70`: the arm `((...args: never[]) => void)` beside `DeprecationBehaviorCallable` hides the parameter types that the first arm declares. Rails: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/deprecation/behaviors.rb:111`.

`examples/chatter/app/models/user.ts:12` and `examples/conduit/app/models/post.ts:27` annotate the `normalizes` parameter by hand to get round it.

A shape that worked in a prototype for `rescueFrom`, inferring from the class and staying bivariant so that `(e: Error) => …` still compiles:

```ts
type Handler<E> = { h(this: unknown, error: E): unknown }["h"];
declare function rescueFrom<E>(
  klass: abstract new (...args: never) => E,
  options: { with: string | Handler<E> },
): void;
```

It covers one class. Rails takes several, and Strings naming a class, so the real signature needs those too. The prototype's `this: unknown` is a placeholder.

`normalizes` has no such source: a method shorthand over `unknown` still gives the callback `unknown`. The value's type is the attribute's, which the model's declared members or `trails-tsc` know. Settle that shape in the PR.

## Acceptance criteria

- The four calls above compile with no annotation, and a use of a member the parameter lacks does not. A type test holds both sides, against the built declarations.
- An annotated parameter, `(e: string) => …` or a subclass of the error, still compiles.
- `rescueFrom` with several classes, with a String class name, and with a String or symbol-style `with:` still compile. `this` in a `function` handler is no worse than today.
- The two annotations in `examples/` are removed.
- Types only: no run-time change, and no `any` added.
