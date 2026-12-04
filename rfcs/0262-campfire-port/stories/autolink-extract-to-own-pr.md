---
title: "autolink: ship packages/autolink in its own PR from main"
status: in-progress
updated: 2026-12-04
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["autolink", "actionview"]
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11077
claim: "2026-12-04T01:04:45Z"
assignee: "autolink-extract-to-own-pr"
blocked-by: null
closed-reason: null
---

## Context

`packages/autolink` (the rails_autolink 1.1.8 port, `vendor/rails_autolink/v1.1.8/lib/rails_autolink/helpers.rb`) was written inside the Campfire mega PR trails#10888, which is too large to review. The package is ~200 lines of `lib/helpers.ts` plus a full port of `test/test_rails_autolink.rb` (27 of 27 tests, `packages/autolink/test/rails-autolink.test.ts`). It reopens `ActionView::Helpers::TextHelper` through the `_includers` write-through the operator ratified on 2026-11-29 (CLAUDE.md, "A Ruby module is a JS object or a JS class"); that write-through in `packages/actionview/lib/helpers/text-helper.ts` lives on the same branch and goes with it.

The operator wants autolink in trails as a shared package (trailmap's session pages are a first consumer: bare URLs in `<pre class="raw">` event bodies). `vendor/sources.ts` already carries the `rails_autolink` entry with `portedBy: "autolink"`, and ci.yml already names `packages/autolink` in `AV_PKGS_RE` and the actionview test step.

## Acceptance criteria

- One PR from `main` carries `packages/autolink`, `TextHelper`'s `_includers` / `included` write-through, the `vendor/sources.ts` entry and the ci.yml registrations, and nothing Campfire-specific.
- trails#10888 drops those files once it lands (merge main; the Campfire side keeps depending on `@blazetrails/autolink`).
- The three follow-ups in this cluster (`autolink-link-option-kebab-case`, `autolink-typed-view-host`, `autolink-parity-enrollment`) may ride in this PR if LOC allows.
