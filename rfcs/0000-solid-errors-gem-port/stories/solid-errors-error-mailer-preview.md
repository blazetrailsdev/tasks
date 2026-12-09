---
title: "Port the ErrorMailer preview"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-mailer
packages: ["solid-errors"]
deps: ["solid-errors-error-mailer-views"]
deps-rfc: []
est-loc: 130
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §9.
`vendor/solid_errors/v0.9.1/test/mailers/previews/solid_errors/error_mailer_preview.rb:1-47`:
`SolidErrors::ErrorMailerPreview < ActionMailer::Preview` with one preview,
`error_occurred`, which builds an unsaved `Error` (`id: 3`, class
`"Stack::Web::Api::Errors::MissingScope"`, severity `"warning"`) and an
unsaved `Occurrence` (`id: 123`, a four-key context, `created_at: 1.day.ago`)
over a ten-line sample backtrace (`sample_backtrace`, `:32-45`) whose lines
use the older `` `Class#method' `` quoting, and returns
`SolidErrors::ErrorMailer.error_occurred(occurrence)`.

The file sits under `test/`, so it is not part of the published gem; the
dummy app finds it through ActionMailer's preview path. trails has
`ActionMailer::Preview` (`packages/actionmailer/lib/preview.ts`).

## Acceptance criteria

- [ ] The preview is ported at the matching path under
      `packages/solid-errors/test/mailers/previews/`, with the sample
      backtrace lines unchanged.
- [ ] The dummy app's preview path includes it, and a `.trails.test.ts`
      renders the preview through `ActionMailer::Preview`'s own lookup
      (`Preview.find`, `call`) and asserts both parts render, the subject is
      `"⚠️ Stack::Web::Api::Errors::MissingScope"`, and the backtrace shows
      a `[GEM_ROOT]` frame and a `/rails/app/…` frame.
- [ ] The sample lines exercise `INPUT_FORMAT`'s backtick arm
      (``in `Foo#bar'``); if a line fails to parse, the fix is in
      `BacktraceLine`.
- [ ] Building the records unsaved with explicit ids works without a
      database write, and the email renders with no dashboard link when the
      dummy has no mailer host.
- [ ] It is not exported from the package entry.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/mailers/previews
```
