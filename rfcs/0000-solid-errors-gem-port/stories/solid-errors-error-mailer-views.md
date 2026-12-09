---
title: "Port the error email's HTML and text templates"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-mailer
packages: ["solid-errors"]
deps: ["solid-errors-error-mailer"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §9.

- `vendor/solid_errors/v0.9.1/app/views/solid_errors/error_mailer/error_occurred.html.erb:1-169`
  — a self-contained HTML document with its own `<style>` block (`:4-107`,
  not the dashboard's stylesheet); the heading with `severity_emoji`,
  `exception_class` and `source` (`:110-112`); the dashboard link `if (url =
occurrence_url)` (`:114-116`); the message; a table of severity, status and
  `@occurrence.created_at.strftime("%Y-%m-%d %H:%M:%S %Z")` (`:124-132`); the
  context table `if @occurrence.context&.any?` (`:136-154`); and the
  backtrace, each line as dirname / basename / number / method or the
  unparsed line, with the first highlighted (`:158-166`).
- `vendor/solid_errors/v0.9.1/app/views/solid_errors/error_mailer/error_occurred.text.erb:1-32`
  — the same content as text: `key.to_s.ljust(20)` for context rows (`:20`),
  and `>>>` on the first backtrace line, three spaces on the rest
  (`:28-30`).

## Acceptance criteria

- [ ] Both templates are ported to `.tse` at the path trails' mailer lookup
      resolves for `SolidErrors::ErrorMailer#error_occurred` (the action's
      file name is kebab-case per the "An action's name is its method's
      name" rule; the PR body records the final path).
- [ ] The HTML template's `<style>` block is byte-identical to the gem's, and
      the rendered email does not contain the string `tailwindcss`, which
      `error_mailer_test.rb:28-34` asserts.
- [ ] `strftime("%Y-%m-%d %H:%M:%S %Z")` renders through trails' `strftime`,
      with `%Z` giving the zone abbreviation of `created_at`'s zone.
- [ ] `@occurrence.context&.any?` is false for `nil` and for an empty object.
- [ ] The text template's whitespace is exact: `ljust(20)` pads to 20
      characters and does not truncate a longer key, and ERB's newline
      handling around `<% %>` tags is reproduced so the text part has the
      gem's blank lines. A snapshot of the rendered text part for a fixed
      occurrence is compared with one rendered by the gem and recorded in the
      test.
- [ ] `File.join(File.dirname(f), File.basename(f))` (`text.erb:28`) is
      ported as written.
- [ ] Both templates call `occurrence_url` once and omit the link when it is
      `nil`.
- [ ] A `.trails.test.ts` renders both parts for an occurrence with a
      context and a mixed backtrace and asserts the message, the three table
      rows, a context row, the highlighted first line, and the link's
      presence and absence.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/error-mailer-views.trails.test.ts
pnpm --filter @blazetrails/solid-errors build
```
