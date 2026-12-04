---
title: "trails-tsc openapi: a status passed to a private render helper, and params read over a literal list, are not documented"
status: claimed
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2026-12-04T02:46:27Z"
assignee: "jbuilder-partial-bang-render-sites"
blocked-by: null
closed-reason: null
---

## Problem

`trails-tsc-views openapi` reads a response's status and an action's params
only where they are literals at the `render` / `params.get` call itself. Two
ordinary controller shapes therefore document less than the action does.

Found in trailmap (trailmap#235, `PushTestsController#deliver`), on
0.1.0-alpha0.7.

**1. A status passed to a private render helper as an argument.**

```ts
async deliver(): Promise<void> {
  if (keys === null) return this._answer(false, "…", 503);
  if (problem !== null) return this._answer(false, problem, 422);
  …
  await this._answer(true, "…", 200);
}

private async _answer(ok: boolean, message: string, status: number): Promise<void> {
  this.noStore();
  await this.render({ json: { ok, message }, status });
}
```

The action answers 200, 410, 422, 502 and 503. The document listed only
`200`. A helper whose status is a literal inside its own body is followed
(`MutationsController#_usage` in trailmap documents its 400), so the gap is
the argument: every call site passes a numeric literal, and the generator does
not look at them.

**2. Params read by mapping over a literal list of names.**

```ts
const [endpoint, p256dh, auth] = ["endpoint", "p256dh", "auth"].map((name) =>
  this.params.get(name),
);
```

warns `PushTestsController#deliver: params key name is not a literal` and
documents no request body, although the three names are literals one
expression away.

Both are the idiomatic shape of the Rails original (`def answer(ok, message,
status)`; `%i[endpoint p256dh auth].map { |name| params[name] }`).

trailmap currently writes the action the long way so the document is
complete: five inline `render({ json, status: <literal> })` calls and three
`this.params.get("<literal>")` reads. `rails/DEVIATIONS.md` records it and
names this story.

## Expected

- When a private method of the controller renders with a `status` that is one
  of its parameters, the generator resolves it from the method's call sites in
  the action being documented: each literal argument becomes a documented
  response, with the body shape the helper renders (and `ok: false` /
  `ok: true` narrowed per call site where the argument is a literal).
- A non-literal argument at some call site documents `default` for that site,
  as an inline non-literal status does today.
- `params.get(name)` inside a callback over an array literal of string
  literals (or a `const` tuple) documents each name.

## Acceptance criteria

- A fixture controller with the `_answer(ok, message, status)` helper above
  and call sites passing 200, 410, 422, 502 and 503 emits exactly those five
  responses for the action, each with the `{ ok, message }` schema.
- The same helper called from two actions documents each action with only its
  own call sites' statuses.
- A call site passing a `number`-typed variable emits `default` beside the
  literal ones, without a "not a known status code" warning.
- `["a", "b"].map((name) => this.params.get(name))` documents `a` and `b`
  and prints no "params key name is not a literal" warning.
- trailmap's `PushTestsController#deliver` can go back to `_answer` and the
  mapped params read with no change to `tmp/openapi.json`, and the
  `rails/DEVIATIONS.md` entry is removed in that change.
