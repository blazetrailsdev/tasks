---
title: "autolink: the :link option takes kebab-case values (email-addresses)"
status: in-progress
updated: 2026-12-04
rfc: "0262-campfire-port"
cluster: campfire-deps
packages: ["autolink"]
deps: ["autolink-extract-to-own-pr"]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11077
claim: "2026-12-04T01:04:45Z"
assignee: "autolink-extract-to-own-pr"
blocked-by: null
closed-reason: null
---

## Context

`packages/autolink/lib/helpers.ts` types and switches on `link?: "all" | "email_addresses" | "urls"`, the Ruby Symbol spelled snake_case (`vendor/rails_autolink/v1.1.8/lib/rails_autolink/helpers.rb`, `case options[:link].to_sym when :all / :email_addresses / :urls`). CLAUDE.md, "Casing is translated, never mirrored", makes a user-visible option value kebab-case: `"email-addresses"`. The tests in `packages/autolink/test/rails-autolink.test.ts` pass `"email_addresses"` as well.

## Acceptance criteria

- `AutoLinkOptions.link` and the switch use `"email-addresses"`; the snake spelling is gone, not aliased.
- The ported tests pass the kebab value; test names unchanged.
