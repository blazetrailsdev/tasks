---
title: "tag, contentTag and the tag builder name HTML attributes"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: view-helpers
packages: ["actionview"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`tag` and `contentTag` (`packages/actionview/lib/helpers/tag-helper.ts:139-200`) take `Record<string, unknown> | Hash | null`. `tag.div(…)` is typed by `TagElement` (line 381), whose arguments are `unknown[]`. `javascriptTag`, `cspMetaTag` and `simpleFormat` each take one open attribute hash, and `sanitize` takes an open hash that it passes to the sanitizer.

`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tag_helper.rb`: `tag.div` also reads `escape`. `javascript_tag` reads `nonce`, where `true` means the request's nonce and `false` removes it (`javascript_helper.rb`). `sanitize` passes its options to the class's safe-list sanitizer (`sanitize_helper.rb`).

## Acceptance criteria

- `tag`, `contentTag`, `javascriptTag`, `cspMetaTag` and `simpleFormat` take `HtmlAttributes`. Those that accept a ruby-compat `Hash` today still do.
- Completion inside `tag.div({ … })` and `tag.div("text", { … })` offers attribute names and `escape`. Content that is not a hash is still accepted.
- `sanitize` takes the options type of the sanitizer in `packages/html-sanitizer`, and an app's own sanitizer can still receive other keys.
- A new `packages/actionview/dx-tests/tag-options.test-d.ts` covers each, with `escape: "no"` rejected. It includes an attribute that is not listed.
- No run-time change.
