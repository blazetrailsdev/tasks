---
title: "html-sanitizer: port rails_api_test.rb allowed_uri? tests"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11158
claim: "2026-12-05T14:39:18Z"
assignee: "html-sanitizer-rails-api-allowed-uri-tests"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails-html-sanitizer/v1.7.2/test/rails_api_test.rb:88-100` has three tests of `Rails::HTML::Sanitizer.allowed_uri?`: `test_allowed_uri_returns_true_for_allowed_protocols`, `…_false_for_disallowed_protocols` and `…_true_for_relative_uris`. `allowed_uri?` is ported (`rails-html-sanitizer` API reads 37/37), but `packages/html-sanitizer/test/rails-api.test.ts` has none of the three, so `pnpm parity:test --package rails-html-sanitizer --missing` lists them.

## Acceptance criteria

- [ ] The three tests are ported into `rails-api.test.ts` with their Ruby names and assertions, and `rails_api_test.rb` reads 18/18.
