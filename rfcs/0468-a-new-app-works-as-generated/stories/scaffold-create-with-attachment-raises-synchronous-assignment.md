---
title: "Generated scaffold create raises on an attachment attribute"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:18:19Z"
assignee: "scaffold-create-with-attachment-raises-synchronous-assignment"
blocked-by: null
closed-reason: null
---

## Context

`rails/scaffold_controller/templates/controller.rb.tt` builds the record with
`@<%= singular_table_name %> = <%= orm_class.build(class_name, "#{singular_table_name}_params") %>`,
which `ActiveModel#build` (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/active_model.rb:44-46`)
renders as `User.new(user_params)`. trails' `ActiveModel.build`
(`packages/trailties/lib/generators/active-model.ts:13`) renders
`new User(this._userParams())`. For a model with `avatar:attachment` the
constructor raises `assignAttributes cannot assign this attribute synchronously`
(`packages/activemodel/lib/attribute-assignment.ts:147`), so a generated
scaffold's `create` fails on every upload. RFC 0087 names
`new User()` + `await user.setAttributes(params)` as the trails spelling
(found porting `uploads_integration_test.rb`, trails#11608).

## Acceptance criteria

- [ ] A scaffold generated with an `attachment` / `attachments` attribute creates a record with an uploaded file through its `create` action.
- [ ] The generator emits the awaitable assignment RFC 0087 settles, keeping `build`'s Rails name and call site.
