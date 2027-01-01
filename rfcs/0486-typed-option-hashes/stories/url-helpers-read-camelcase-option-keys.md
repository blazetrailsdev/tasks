---
title: "buttonTo, mailTo, smsTo and phoneTo read camelCase option keys"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: view-helpers
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12159
claim: "2027-01-01T11:21:35Z"
assignee: "form-field-helpers-type-their-options"
blocked-by: null
closed-reason: null
---

## Context

This is the one run-time change in the RFC. `packages/actionview/lib/helpers/url-helper.ts` reads four options in Ruby's spelling: `authenticity_token` (line 144), `form_class` (155), `reply_to` (260) and `country_code` (343, 365). Option keys in trails are camelCase (root `CLAUDE.md`, "Casing is translated"; RFC 0149), and `form-tag-helper.ts` reads `authenticityToken`.

Ran at `a52ae9f89e`:

- `phoneTo("123", "P", { countryCode: "01" })` gives `<a countryCode="01" href="tel:123">P</a>`. The code is lost and an invalid attribute is printed.
- `mailTo("x@y.z", "M", { replyTo: "a@b.c" })` gives `<a replyTo="a@b.c" href="mailto:x@y.z">M</a>`.

With `buttonTo`, `authenticityToken: false` is not read either, so the form still contains a token (read, not run).

## Acceptance criteria

- The four helpers read `authenticityToken`, `formClass`, `replyTo` and `countryCode`. The query parameter that `mailTo` writes is still `reply-to`.
- The snake_case spellings are no longer read, unless RFC question 3 says otherwise.
- `packages/actionview/test/template/url-helper.test.ts` and `examples/electron-writebook/app/views/leaves/_delete.html.tse` use the camelCase keys. No other use of the four old names as an option of these helpers is left in `packages/` or `examples/`.
- A test shows that `buttonTo(…, { authenticityToken: false })` prints no token.
