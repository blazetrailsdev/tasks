---
title: "rails-8-1-4-1-unported-8-1-test-singletons"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: burn-down
packages: ["activerecord", "actionmailer", "activejob"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11545
claim: "2026-12-18T09:31:47Z"
assignee: "json-gem-coder-encoder"
blocked-by: null
closed-reason: null
---

## Context

At trails `b721d14ceb`, `pnpm parity:test -- --missing` reports four Rails
8.1-added tests that their burn-down stories left unported, with no story
owning them now:

- `AdapterTest > type map is ractor shareable`
  (`vendor/rails/v8.1.4.1/activerecord/test/cases/adapter_test.rb:17`). It
  asserts `Ractor.shareable?` on each cast type; JS has no Ractors.
- `AdapterTest > #exec_query queries return an ActiveRecord::Result with affected rows`
  (`adapter_test.rb:156`). `rails-8-1-4-1-activerecord-connection-adapters`
  (trails#11463) did not mention it.
- `MailerHelperTest > stylesheet link tag without nonce method`
  (`vendor/rails/v8.1.4.1/actionmailer/test/mail_helper_test.rb`). trails#11487
  handed it to `rails-8-1-4-1-actionview-helpers` (it needs
  `auto_include_nonce_for_styles` in `stylesheet_link_tag`,
  `asset_tag_helper.rb:232`); that story is done and the test is still missing.
- `AdapterTest > sidekiq adapter should be deprecated`
  (`vendor/rails/v8.1.4.1/activejob/test/cases/adapter_test.rb:11`). It is
  gated on `adapter_is?(:sidekiq)`, and trails ports no queue-gem adapters
  (trails#11473).

## Acceptance criteria

- [ ] `#exec_query queries return an ActiveRecord::Result with affected rows`
      and `stylesheet link tag without nonce method` are ported, converging the
      code where they fail.
- [ ] `type map is ractor shareable` and `sidekiq adapter should be deprecated`
      are recorded as not ported with their reasons, the way trails records
      other unportable tests, so `parity:test` stops reporting them missing.
