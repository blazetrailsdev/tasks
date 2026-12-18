---
title: "struct-new-accepts-class-name-string"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11545
claim: "2026-12-18T09:31:47Z"
assignee: "json-gem-coder-encoder"
blocked-by: null
closed-reason: null
---

## Context

MRI's `rb_struct_s_def` (`vendor/ruby/v3.3.11/struct.c:643`) takes an optional leading
capitalized String naming the class: `Struct.new("Post", :title)` defines `Struct::Post`, whose
`to_s` / `name` is `"Struct::Post"`. trails' `Struct.new` (`packages/ruby-compat/lib/struct.ts`)
treats every String as a member name, so actionview's test models are built without their name
(`packages/actionview/test/template/form-options-helper.test.ts`, `const Post = Struct.new("title", ...)`
against `vendor/rails/v8.1.4.1/actionview/test/template/form_options_helper_test.rb:26`).

`FormOptionsHelperTest#test_select_with_class` (`form_options_helper_test.rb:541-546`, added in
Rails 8.1) renders `select(:post, :class, [Post])` and expects `value="Struct::Post"`; it was left
unported by rails-8-1-4-1-actionview-form-helpers because the class renders as
`#<Class:0x...>`.

## Acceptance criteria

- [ ] `Struct.new` accepts a leading capitalized class-name String, seats the class as
      `Struct::<Name>`, and `rbModName` answers `"Struct::<Name>"`.
- [ ] actionview's form-options test models pass their Rails names (`"Post"`, `"Continent"`, `"Country"`).
- [ ] `FormOptionsHelperTest > select with class` is ported.
