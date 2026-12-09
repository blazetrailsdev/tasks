---
title: "Port the errors controller integration tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps: ["solid-errors-occurrences-views"]
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §7 and §8. The code is ported by the six dashboard stories before this
one; this story ports the file that exercises them together.

Test: `vendor/solid_errors/v0.9.1/test/controllers/solid_errors/errors_controller_test.rb`
(9):

- "occurrence pagination links use the default page size without an items
  param"
- "occurrence pagination links keep the items param"
- "occurrence pagination links ignore url_for options in the request params"
- "inline styles and scripts carry the content security policy nonce"
- "an occurrence reported without a backtrace still renders"
- "the application backtrace lists only application frames and the hidden
  full backtrace lists them all"
- "a backtrace without application frames offers the full trace"
- "the dashboard links back to the host app's root"
- "the dashboard renders in apps that do not make English available"

`setup` reports two errors with the same message, so there is one error with
two occurrences (`:4-7`). Helpers: `report_errors(count)` and
`pagination_hrefs` (`css_select("nav[aria-label=Pages] a[href]")`).

## Acceptance criteria

- [ ] `test/controllers/solid-errors/errors-controller.test.ts` ports the 9
      tests under their names, on trails' `ActionDispatch::IntegrationTest`
      (`packages/actionpack/lib/action-dispatch/testing/integration.ts:695`),
      with the two helpers file-local.
- [ ] `solid_errors.error_path(@error, page: 2)` is the mounted engine's
      route proxy on the test; the expected hrefs include the mount point
      (`/solid_errors/…`).
- [ ] The first test reports 19 more errors for 21 occurrences and expects
      exactly two links, both to page 2 (Next and Last), with no `items`
      key.
- [ ] The nonce test reads the nonce out of the `Content-Security-Policy`
      header's `style-src`, and asserts every `style` and `script:not([src])`
      element carries it. The dummy's CSP settings from
      `solid-errors-engine-dummy-app-and-subscriber-tests` make the header
      present.
- [ ] The two backtrace tests write a backtrace by hand:
      `"#{Gem.path.first}/gems/rack-3.0.0/lib/rack.rb:1:in 'call'"` and a
      line in the dummy's routes file. The gem frame's path is built from
      trails' `Gem.path.first`; the literal `gems/rack-3.0.0/lib/rack.rb`
      tail is data and stays. The application frame names the dummy's
      `config/routes.ts`.
- [ ] `assert_select "#backtrace-full-…[hidden] summary", count: 2` and the
      other selector assertions go through trails' `assertSelect`.
- [ ] The last test sets `I18n.available_locales = [:fr]` and restores all
      three settings in a `finally`. It passes because
      `use_english_when_available` skips `with_locale` and every helper the
      views call falls back without an `:en` locale; if a helper raises
      `I18n::InvalidLocale` or a missing-translation error under `:fr`, the
      fix is in that helper's package and is filed there.
- [ ] No source file changes. A failure is fixed in the owning story's file,
      and the PR says what was wrong.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/controllers
pnpm parity:test
```
