---
title: "html-sanitizer-rails-api-test-names"
status: in-progress
updated: 2026-11-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 40
priority: 2
pr: trails#10908
claim: "2026-11-29T16:58:45Z"
assignee: "html-sanitizer-rails-api-test-names"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails-html-sanitizer/v1.6.2/test/rails_api_test.rb` → `packages/html-sanitizer/test/rails-api.test.ts` is 0/15 matched with 15 TS-only extras: the tests are ported but under names the gate does not match. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] Each test in `rails-api.test.ts` carries its Rails test's name so `parity:test --package rails-html-sanitizer` reports 15/15 for the file.
