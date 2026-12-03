---
title: "trails-tsc openapi: a number-typed status warns as unknown and a conditional loses its literal branch"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Problem

`packages/trails-tsc/lib/plugins/openapi.ts:537` warns
`<Controller>#<action>: status <expr> is not a known status code` whenever
`statusCodes` cannot reduce a `render({ status })` expression to literals, and
documents the response under `default`.

In trailmap on 0.1.0-alpha0.6 this prints 20 warnings on every
`trails-tsc-views openapi` and `openapi --check` run. Every one is a status
typed `number` on purpose, most of them an upstream status passed through:

```text
FleetController#read: status answer.status is not a known status code
SessionsController#file: status response.status >= 400 ? response.status : 502 is not a known status code
RfcPagesController#move: status this.rfc === null ? 404 : code is not a known status code
```

Three things are wrong:

- The wording says the code is unknown. The code is a `number`; `default` is
  the correct OpenAPI answer for it, and nothing is wrong with the action.
- A conditional with one literal branch loses the literal. `cond ? 404 : code`
  and `x >= 400 ? x : 502` document only `default`, although 404 and 502 are
  known.
- There is no way for an action to say the status is deliberately open, so the
  warnings never go away and a new, real one is lost among them.

## Expected

- A conditional or union status documents each literal branch, plus `default`
  for the non-literal part.
- A status whose type is plain `number` documents `default` without a warning,
  or with one that says the status is not statically known.
- The warning is kept for a literal that is not an HTTP status (a typo such as
  `status: 2000` or an unknown symbol name).

## Acceptance criteria

- `render({ json, status: cond ? 404 : code })` with `code: number` emits
  responses `404` and `default`.
- `render({ json, status: upstream.status })` emits `default` and no warning.
- A test in `packages/trails-tsc/test/plugins/` covers both and the typo case.
