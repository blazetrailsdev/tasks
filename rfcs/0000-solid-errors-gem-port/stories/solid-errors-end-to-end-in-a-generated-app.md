---
title: "A generated app records an error and serves the dashboard"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-install
packages: ["solid-errors", "trailties"]
deps:
  [
    "solid-errors-install-generator",
    "solid-errors-errors-controller-test",
    "solid-errors-error-mailer-test",
    "error-reporter-callers-await-report",
  ]
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Verification. Every other story tests against the package's dummy app,
which imports the package's source. This one proves the published shape: a
generated app that depends on `@blazetrails/solid-errors`, with nothing wired
by hand that the gem's README does not ask for.

The gem's README has an app do four things: add the gem, run the install
generator, add an `errors` database to `config/database.yml` (with
`migrations_paths: db/errors_migrate`) and load its schema, and mount the
engine (`mount SolidErrors::Engine, at: "/solid_errors"`).

`Bundler.require` imports each `@blazetrails/*` dependency's entry
(`packages/ruby-compat/lib/bundler.ts`), which is how the engine registers.

## Acceptance criteria

- [ ] A test generates an app (the harness trailties' own generated-app
      tests use), adds the built package, runs
      `trails generate solid-errors:install`, adds the `errors` database to
      the app's database config, loads `db/errors_schema.ts` into it, and
      mounts the engine.
- [ ] A controller action that throws produces one row in `solid_errors` and
      one in `solid_errors_occurrences`, in the `errors` database and not the
      primary one, by the time the request's response has been sent. This is
      the path through `ActionDispatch::Executor`, so the severity is
      `error` and the context's `controller` is `"<Name>Controller#<action>"`.
- [ ] `GET /solid_errors` without credentials is 401 when
      `config.solidErrors.password` is set, and with them lists the error;
      `GET /solid_errors/:id` shows the occurrence with an application frame
      from the generated app.
- [ ] Resolving through the dashboard's form succeeds with CSRF protection
      on.
- [ ] The views and the locale file are found from the package's `dist`, not
      its source tree.
- [ ] The test records, in a comment and the PR body, what path an
      application frame names in the generated app under the development
      server and under a production build (`.ts` or compiled `.js`), and
      whether `get_source` found the file. This is the evidence RFC open
      question 2 asks for; it does not change the code.
- [ ] With `config.solidErrors.sendEmails = true` and an `emailTo`, the same
      request enqueues one `ErrorMailer` delivery.
- [ ] `examples/` is not changed. Adding the package to an example app is a
      separate decision.

## Definition of done

A test that imports the package's source by relative path does not close this
story.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/generated-app.trails.test.ts
```
