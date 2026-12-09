---
title: "Write the solid-errors README and link it from the error reporting guide"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-install
packages: ["solid-errors"]
deps: ["solid-errors-end-to-end-in-a-generated-app"]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/solid_errors/v0.9.1/README.md` (515 lines) documents installation,
the errors database, every configuration option, authentication, email
notifications, the notification events, `SolidErrors.migrated?` and the
dashboard. `packages/solid-cable` has no README of its own to copy; the
package READMEs under `packages/rack-attack` and `packages/geared-pagination`
are the shape.

trails' own guide, `packages/website/docs/guides/error-reporting.md`,
describes `Trails.error` and writing a subscriber.

## Acceptance criteria

- [ ] `packages/solid-errors/README.md` covers, in trails' spellings:
      install (`pnpm add`, `trails generate solid-errors:install`), the
      `errors` database entry and loading its schema, mounting the engine,
      all seventeen options with their defaults and `SOLIDERRORS_*`
      variables, basic auth, email settings and `emailSubject`, the four
      `*.solid_errors` notification events with their payloads, `isMigrated()`
      as a test-suite assertion, and `destroyAfter`.
- [ ] Every code sample is taken from a passing test or the generated-app
      test, not written from the Ruby README by translation alone.
- [ ] It states what differs from the gem and why, each with the story that
      decided it: `await Trails.error.report(...)`, the source excerpt's file
      (RFC open question 2) and the code fence language (question 4).
- [ ] `packages/website/docs/guides/error-reporting.md` links to the package
      as a ready-made subscriber.
- [ ] The root `README.md` package list names the package, if the scaffold
      story did not already.

## Notes

Docs-only; the estimate is for the code samples' test fixtures, if any.
