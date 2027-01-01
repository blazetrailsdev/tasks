---
title: "The URL helpers name their HTML options and take url_for's own type"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: view-helpers
packages: ["actionview"]
deps: ["form-field-helpers-type-their-options", "url-helpers-read-camelcase-option-keys"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`packages/actionview/lib/helpers/url-helper.ts:57` has `type HtmlOptions = Record<string, unknown>`, used by `linkTo`, `buttonTo`, `linkToIf`, `linkToUnless`, `linkToUnlessCurrent`, `mailTo`, `smsTo` and `phoneTo`. `linkTo` is the most used helper in the repo's `.tse` views, with 277 calls. The link target is `unknown`.

Keys Rails reads, from `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/url_helper.rb`; every other key is an attribute:

- `link_to`: `method`, `remote`;
- `button_to`: `method`, `remote`, `params`, `authenticity_token`, `form` (an attribute hash), `form_class`;
- `mail_to`: `cc`, `bcc`, `body`, `subject`, `reply_to`; `sms_to`: `country_code`, `body`; `phone_to`: `country_code`.

Action Pack exports `UrlForOptions` (`packages/actionpack/lib/action-dispatch/routing/url-for.ts:70`) for the target. Action View has its own looser `UrlForOptions` (`packages/actionview/lib/routing-url-for.ts:17`), and Action Pack is only an optional peer of Action View.

`linkTo` and `buttonTo` move their arguments along when they are given a block: `linkTo(url, htmlOptions, null, block)`.

## Acceptance criteria

- The eight helpers take option types built on `HtmlAttributes` with the keys above, in both argument orders.
- `method` offers the HTTP verbs and accepts any other string.
- The target has a type that offers `controller`, `action`, `anchor` and `onlyPath` in a hash, and rejects nothing `url_for` takes. Action View still compiles in an app without Action Pack.
- A new `packages/actionview/dx-tests/url-options.test-d.ts` covers each helper: a valid call, and `remote: "yes"` rejected for `linkTo`. It includes the block form.
- The repo's `.tse` views compile with no edit, or the PR says which were wrong.
- No run-time change.
