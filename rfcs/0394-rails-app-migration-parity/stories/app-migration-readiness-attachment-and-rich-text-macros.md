---
title: "Readiness resolves what has_one_attached, has_many_attached and has_rich_text define"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

Listed under "Not resolved" in trails#11913. `CallVisitor#declare` in `packages/app-parity/lib/extract-rails-calls.rb` records only `<name>`, `<name>=` and `<name>?` for `has_one_attached`, `has_many_attached` and `has_rich_text`, so `trails-parity --readiness` reports the associations and scopes they also define as unknown, and what is chained on them as unresolved.

- `vendor/rails/v8.1.4.1/activestorage/lib/active_storage/attached/model.rb:128-131` (`has_one_attached`): `has_one :"#{name}_attachment"`, `has_one :"#{name}_blob"` and `scope :"with_attached_#{name}"`.
- `vendor/rails/v8.1.4.1/activestorage/lib/active_storage/attached/model.rb:232-235` (`has_many_attached`): `has_many :"#{name}_attachments"`, `has_many :"#{name}_blobs"` and the same scope.
- `vendor/rails/v8.1.4.1/actiontext/lib/action_text/attribute.rb:86-91` (`has_rich_text`): `has_one :"rich_text_#{name}"`, `scope :"with_rich_text_#{name}"` and `scope :"with_rich_text_#{name}_and_embeds"`.

The converged shape records each of these where the extractor already records associations (`declare_association`) and scopes, with the `class_name` Rails gives, so `Resolver#association` in `packages/app-parity/lib/readiness.ts` resolves them with no new rule.

## Acceptance criteria

- The associations each macro defines resolve to `ActiveStorage::Attachment`, `ActiveStorage::Blob` or the rich text class, and to a relation for `has_many_attached`.
- The `with_attached_*` and `with_rich_text_*` scopes resolve to a relation of the model.
- The reader of an attachment (`avatar`) resolves to `ActiveStorage::Attached::One` or `ActiveStorage::Attached::Many`.
- `packages/app-parity/test/cli.test.ts` covers each macro, and the PR states Campfire's unresolved and unknown counts before and after.
